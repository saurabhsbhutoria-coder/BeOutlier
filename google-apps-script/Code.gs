/**
 * BeOutlier lead pipeline: website form -> this script -> Google Sheet + emails.
 *
 * Setup (see SETUP.md, steps 1 to 3):
 *   1. Extensions > Apps Script in the Sheet, paste this file.
 *   2. Run setup() once from the editor and approve the permissions. It creates
 *      the Script Properties:
 *        SHARED_SECRET  a long random value; copy it into APPS_SCRIPT_SECRET in Vercel
 *        TEAM_EMAIL     where lead alerts go (default teambeoutlier@gmail.com, editable)
 *   3. (Properties can be changed later in Project Settings > Script Properties.)
 *   4. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 *      Copy the URL into APPS_SCRIPT_URL in Vercel.
 */

var HEADERS = [
  'lead_id', 'submitted_at_ist', 'program', 'house', 'form_type',
  'student_name', 'grade', 'age', 'school', 'board', 'city', 'preferred_campus', 'friends',
  'parent_name', 'parent_whatsapp', 'parent_email', 'consent',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid',
  'page_url', 'referrer', 'status', 'notes',
  'referred_by'
];

var STATUSES = ['New', 'Test sent', 'Test done', 'Call done', 'Selected', 'Rejected', 'Enrolled', 'Paid'];

var SUMMER_PROGRAMS = ['Founders Fellowship', 'Robotics Fellowship', 'Design and Architecture Fellowship'];
var HACKATHON = 'Robotics Hackathon';
var HACKATHON_SEATS = 30;

// What the booking emails say about each paid event (Founders Workshop added 23 December 2026).
// The key is the program name exactly as the website sends it.
var EVENTS = {
  'Robotics Hackathon': {
    details: '26 and 27 December, The Green Acres Academy, Chembur. 10 am to 7 pm, both days.',
    community: 'We will add your WhatsApp number to the BeOutlier Robotics Hackathon community. Every update reaches you there from now on: the schedule, what to bring, and reminders before 26 December.',
    noun: 'booking', submitted: 'application',
    referral: true
  },
  'Founders Workshop': {
    details: 'Saturday 9 January 2027, 10:30 am to 12 pm, Chatrabhuj Narsee School, Kandivali. Parents can come along.',
    community: 'We will add your WhatsApp number to the BeOutlier Founders Workshop community. Every update reaches you there from now on, with reminders before 9 January.',
    noun: 'registration', submitted: 'registration',
    referral: false
  }
};

var WHATSAPP_DISPLAY = '+91 88286 90027';
var WHATSAPP_LINK = 'https://wa.me/918828690027';
var UPI_ID = 'dubeyishan402-1@okicici';

// ---------------------------------------------------------------- entry points

function doPost(e) {
  var body;
  try {
    body = JSON.parse(e.postData.contents);
  } catch (err) {
    return out_({ ok: false, error: 'bad_json' });
  }

  var props = PropertiesService.getScriptProperties();
  var secret = props.getProperty('SHARED_SECRET');
  if (!secret || !safeEqual_(String(body.secret || ''), secret)) {
    return out_({ ok: false, error: 'unauthorised' });
  }

  // Seat counter for the hackathon page (added 30 November 2026): how many booking forms are in the Sheet.
  if (body.action === 'count') {
    try {
      var data = leadsSheet_().getDataRange().getValues();
      var pc = HEADERS.indexOf('program');
      var n = 0;
      for (var r = 1; r < data.length; r++) if (String(data[r][pc]) === HACKATHON) n++;
      return out_({ ok: true, program: HACKATHON, count: n, seats: HACKATHON_SEATS });
    } catch (err) {
      console.error('COUNT_ERROR', err);
      return out_({ ok: false, error: 'count_error' });
    }
  }

  // Hackathon UPI payment (simplified 8 December 2026): the parent ticks "I have paid" and may
  // attach the payment screenshot. The row is marked "paid, to verify" in notes; the screenshot is
  // emailed to the team. The team checks the UPI app and sets the status to Paid.
  if (body.action === 'payment') {
    var pid = String(body.lead_id || '');
    if (!/^BO-\d{6}-[A-Z2-7]{6}$/.test(pid) || body.paid !== true) return out_({ ok: false, error: 'bad_payment' });
    var shot = null;
    if (body.screenshot && body.screenshot.data) {
      try {
        shot = Utilities.newBlob(Utilities.base64Decode(String(body.screenshot.data)), String(body.screenshot.type || 'image/jpeg'), String(body.screenshot.name || ('payment-' + pid + '.jpg')));
      } catch (err) { console.error('SCREENSHOT_DECODE_FAILED', err, pid); }
    }
    var plock = LockService.getScriptLock();
    var paid = {};
    try {
      plock.waitLock(20000);
      var psheet = leadsSheet_();
      var cell = psheet.getRange('A:A').createTextFinder(pid).matchEntireCell(true).findNext();
      if (!cell) return out_({ ok: false, error: 'not_found' });
      var prow = cell.getRow();
      var values = psheet.getRange(prow, 1, 1, HEADERS.length).getValues()[0];
      HEADERS.forEach(function (h, i) { paid[h] = values[i]; });
      var notesCol = HEADERS.indexOf('notes') + 1;
      var note = 'Marked paid by parent ' + clean_(body.submitted_at_ist) + (shot ? ', screenshot emailed' : ', no screenshot') + ' (to verify)';
      var before = String(psheet.getRange(prow, notesCol).getValue() || '');
      psheet.getRange(prow, notesCol).setValue(before ? before + ' | ' + note : note);
      SpreadsheetApp.flush();
    } catch (err) {
      console.error('PAYMENT_SHEET_ERROR', err, pid);
      return out_({ ok: false, error: 'sheet_error' });
    } finally {
      plock.releaseLock();
    }
    try { sendPaymentTeamEmail_(paid, shot, props); } catch (err) { console.error('PAYMENT_TEAM_EMAIL_FAILED', err); }
    try { sendPaymentParentEmail_(paid, props); } catch (err) { console.error('PAYMENT_PARENT_EMAIL_FAILED', err); }
    return out_({ ok: true });
  }

  var lead = body.lead || {};
  if (!/^BO-\d{6}-[A-Z2-7]{6}$/.test(String(lead.lead_id || ''))) {
    return out_({ ok: false, error: 'bad_lead_id' });
  }

  var duplicate = false;
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    var sheet = leadsSheet_();
    var found = sheet.getRange('A:A').createTextFinder(lead.lead_id).matchEntireCell(true).findNext();
    if (found) {
      duplicate = true; // a retry of a lead we already stored
    } else {
      var row = HEADERS.map(function (h) {
        if (h === 'status') return 'New';
        if (h === 'notes') return '';
        return clean_(lead[h]);
      });
      sheet.appendRow(row);
      SpreadsheetApp.flush();
    }
  } catch (err) {
    console.error('SHEET_ERROR', err, JSON.stringify(lead));
    return out_({ ok: false, error: 'sheet_error' });
  } finally {
    lock.releaseLock();
  }

  // Emails go out after the lock is released, so the Sheet is never held up by mail.
  if (!duplicate) {
    try { sendTeamEmail_(lead, props); } catch (err) { console.error('TEAM_EMAIL_FAILED', err); }
    try { sendParentEmail_(lead, props); } catch (err) { console.error('PARENT_EMAIL_FAILED', err); }
  }

  return out_({ ok: true, leadId: lead.lead_id, duplicate: duplicate });
}

function doGet() {
  return out_({ ok: true, service: 'beoutlier-leads' });
}

// ---------------------------------------------------------------- one time setup

/** Run once from the editor. Safe to run again. */
function setup() {
  var ss = SpreadsheetApp.getActive();
  var sheet = leadsSheet_();

  // The shared secret is created here, once, so it never has to be typed anywhere.
  // Copy it from Project Settings > Script Properties into APPS_SCRIPT_SECRET.
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty('SHARED_SECRET')) {
    props.setProperty('SHARED_SECRET', Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''));
  }
  if (!props.getProperty('TEAM_EMAIL')) {
    props.setProperty('TEAM_EMAIL', 'teambeoutlier@gmail.com');
  }
  // Make sure MailApp is authorised during setup, not on the first real lead.
  MailApp.getRemainingDailyQuota();

  var statusCol = HEADERS.indexOf('status') + 1;
  var rule = SpreadsheetApp.newDataValidation().requireValueInList(STATUSES, true).setAllowInvalid(false).build();
  sheet.getRange(2, statusCol, sheet.getMaxRows() - 1, 1).setDataValidation(rule);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#25282A').setFontColor('#F7F4EF');
  sheet.setFrozenRows(1);

  var funnel = ss.getSheetByName('Funnel') || ss.insertSheet('Funnel');
  funnel.clear();
  funnel.clearConditionalFormatRules();

  var P = 'Leads!' + col_('program') + ':' + col_('program');
  var S = 'Leads!' + col_('status') + ':' + col_('status');

  var rows = [['Program', 'Applications', 'Offers', 'Enrolled', 'Offer rate', 'Within 15%']];
  SUMMER_PROGRAMS.forEach(function (name, i) {
    var r = i + 2;
    rows.push([
      name,
      '=COUNTIF(' + P + ',A' + r + ')',
      '=COUNTIFS(' + P + ',A' + r + ',' + S + ',"Selected")+COUNTIFS(' + P + ',A' + r + ',' + S + ',"Enrolled")',
      '=COUNTIFS(' + P + ',A' + r + ',' + S + ',"Enrolled")',
      '=IF(B' + r + '=0,0,C' + r + '/B' + r + ')',
      '=IF(B' + r + '=0,"",IF(E' + r + '<=0.15,"Yes","Over 15%"))'
    ]);
  });
  var t = SUMMER_PROGRAMS.length + 2;
  rows.push([
    'Summer 2027 total',
    '=SUM(B2:B' + (t - 1) + ')',
    '=SUM(C2:C' + (t - 1) + ')',
    '=SUM(D2:D' + (t - 1) + ')',
    '=IF(B' + t + '=0,0,C' + t + '/B' + t + ')',
    '=IF(B' + t + '=0,"",IF(E' + t + '<=0.15,"Yes","Over 15%"))'
  ]);
  funnel.getRange(1, 1, rows.length, 6).setValues(rows);
  funnel.getRange(2, 5, rows.length - 1, 1).setNumberFormat('0.0%');

  var h = rows.length + 2;
  var hack = [
    ['Hackathon (open to all)', 'Bookings', 'Paid', 'Seats', 'Seats left', ''],
    [HACKATHON, '=COUNTIF(' + P + ',A' + (h + 1) + ')', '=COUNTIFS(' + P + ',A' + (h + 1) + ',' + S + ',"Paid")', HACKATHON_SEATS, '=D' + (h + 1) + '-C' + (h + 1), '']
  ];
  funnel.getRange(h, 1, 2, 6).setValues(hack);

  funnel.getRange(1, 1, 1, 6).setFontWeight('bold').setBackground('#25282A').setFontColor('#F7F4EF');
  funnel.getRange(h, 1, 1, 6).setFontWeight('bold').setBackground('#25282A').setFontColor('#F7F4EF');
  funnel.getRange(t, 1, 1, 6).setFontWeight('bold');
  funnel.setColumnWidth(1, 300);

  var over = SpreadsheetApp.newConditionalFormatRule()
    .whenFormulaSatisfied('=$E2>0.15')
    .setBackground('#D9CBB8')
    .setRanges([funnel.getRange(2, 1, rows.length - 1, 6)])
    .build();
  funnel.setConditionalFormatRules([over]);
  funnel.setFrozenRows(1);
}

// ---------------------------------------------------------------- emails

function sendTeamEmail_(lead, props) {
  var to = props.getProperty('TEAM_EMAIL') || 'teambeoutlier@gmail.com';
  var digits = String(lead.parent_whatsapp || '').replace(/\D/g, '');
  var wa = 'https://wa.me/' + digits;

  var rows = HEADERS.filter(function (h) { return h !== 'status' && h !== 'notes'; }).map(function (h) {
    var v = lead[h] == null ? '' : String(lead[h]);
    return '<tr><th align="left" style="padding:6px 12px;border-bottom:1px solid #e5e4de;font:600 12px monospace;color:#62686B;text-transform:uppercase">' +
      esc_(h) + '</th><td style="padding:6px 12px;border-bottom:1px solid #e5e4de;font:14px Arial,sans-serif;color:#25282A">' + esc_(v) + '</td></tr>';
  }).join('');

  var html =
    '<div style="font-family:Arial,sans-serif;color:#25282A">' +
    '<p style="font-size:18px;font-weight:bold;margin:0 0 12px">' + esc_(lead.program) + ': ' + esc_(lead.student_name) + ', ' + esc_(lead.city) + '</p>' +
    '<p style="margin:0 0 16px"><a href="' + wa + '" style="display:inline-block;background:#6CD4B1;color:#25282A;font-weight:bold;padding:10px 16px;border-radius:8px;text-decoration:none;border:2px solid #25282A">WhatsApp ' +
    esc_(lead.parent_name) + ' on ' + esc_(lead.parent_whatsapp) + '</a></p>' +
    '<table cellspacing="0" style="border-collapse:collapse;border:1px solid #e5e4de">' + rows + '</table>' +
    '<p style="font-size:12px;color:#62686B;margin-top:16px">Move the status in the Leads tab as the application progresses.</p>' +
    '</div>';

  MailApp.sendEmail({
    to: to,
    subject: 'New lead: ' + lead.program + ' · ' + lead.student_name + ' · ' + lead.city,
    htmlBody: html,
    name: 'BeOutlier Leads',
    replyTo: lead.parent_email || to
  });
}

function sendParentEmail_(lead, props) {
  if (!lead.parent_email) return;
  var team = props.getProperty('TEAM_EMAIL') || 'teambeoutlier@gmail.com';
  var first = String(lead.student_name || '').split(' ')[0] || 'your child';
  var isBooking = lead.form_type === 'booking';
  var noun = (EVENTS[lead.program] && EVENTS[lead.program].noun) || 'booking';
  var subject, lines;

  if (lead.form_type === 'waitlist') {
    // Waitlist for the next hackathon edition (17 December 2026). No payment, no test.
    subject = first + ' is on the waitlist for the next BeOutlier Robotics Hackathon';
    lines = [
      'Hello ' + lead.parent_name + ',',
      first + ' is on the waitlist for the next edition of the BeOutlier Robotics Hackathon.',
      'We will message you on WhatsApp the day bookings open. Nothing to pay now.',
      'Reference: ' + lead.lead_id,
      'Questions? Reply to this email or WhatsApp us on ' + WHATSAPP_DISPLAY + '.'
    ];
  } else if (isBooking) {
    subject = first + "'s seat at the " + lead.program;
    lines = [
      'Hello ' + lead.parent_name + ',',
      first + "'s details for the " + lead.program + ' are in. ' + (EVENTS[lead.program] ? EVENTS[lead.program].details : ''),
      'The ' + noun + ' is complete once the payment of ' + (lead._fee || 'the fee') + ' is made by UPI on the ' + noun + ' page. If you did not finish paying there, pay to the UPI ID ' + UPI_ID + ' and WhatsApp us the payment screenshot with your ' + noun + ' reference.',
      cap_(noun) + ' reference: ' + lead.lead_id,
      'Questions? Reply to this email or WhatsApp us on ' + WHATSAPP_DISPLAY + '.'
    ];
  } else {
    subject = first + "'s application to the " + lead.program;
    lines = [
      'Hello ' + lead.parent_name + ',',
      first + "'s application to the " + lead.program + (lead.house ? ' (' + lead.house + ')' : '') + ' is in.',
      'What happens next. One: the aptitude test. The link reaches this email and your WhatsApp. Nothing to memorise. Two: a screening call. We want to hear how ' + first + ' thinks. Three: a letter. Selected or not.',
      'Only 15 out of 100 will make it to the fellowship. Every application is read.',
      'Application reference: ' + lead.lead_id,
      'Questions? Reply to this email or WhatsApp us on ' + WHATSAPP_DISPLAY + '.'
    ];
  }

  var button = isBooking && lead._payment_url
    ? '<p style="margin:20px 0"><a href="' + esc_(lead._payment_url) + '" style="display:inline-block;background:#D9CBB8;color:#25282A;font-weight:bold;padding:12px 18px;border-radius:8px;text-decoration:none;border:2px solid #25282A">Pay ' + esc_(lead._fee || '') + ' and lock the seat</a></p>'
    : '';

  var html =
    '<div style="font-family:Arial,sans-serif;color:#25282A;max-width:560px">' +
    '<p style="font:bold 22px Impact,Arial Narrow,sans-serif;letter-spacing:0.5px;margin:0 0 20px">BE OUTLIER</p>' +
    lines.map(function (l) { return '<p style="font-size:15px;line-height:1.5;margin:0 0 14px">' + esc_(l) + '</p>'; }).join('') +
    button +
    '<p style="font-size:15px;margin:20px 0 0">BeOutlier<br><span style="color:#62686B">Think.Learn.Create</span></p>' +
    '</div>';

  MailApp.sendEmail({
    to: lead.parent_email,
    subject: subject,
    htmlBody: html,
    body: lines.join('\n\n') + (isBooking && lead._payment_url ? '\n\nPay here: ' + lead._payment_url : '') + '\n\nBeOutlier',
    name: 'BeOutlier',
    replyTo: team
  });
}

/** Team alert: a parent ticked "I have paid". Check the UPI app (screenshot attached if they sent one), then mark the row Paid. */
function sendPaymentTeamEmail_(row, shot, props) {
  var to = props.getProperty('TEAM_EMAIL') || 'teambeoutlier@gmail.com';
  var digits = String(row.parent_whatsapp || '').replace(/\D/g, '');
  var html =
    '<div style="font-family:Arial,sans-serif;color:#25282A">' +
    '<p style="font-size:18px;font-weight:bold;margin:0 0 12px">Payment to verify: ' + esc_(row.student_name) + '</p>' +
    '<p style="font-size:15px;margin:0 0 8px">' + (shot ? 'Payment screenshot attached.' : 'No screenshot sent. Check the UPI app for ' + esc_(row.parent_name) + '.') + '</p>' +
    '<p style="font-size:15px;margin:0 0 8px">Booking: ' + esc_(row.lead_id) + ' · ' + esc_(row.program) + '</p>' +
    '<p style="font-size:15px;margin:0 0 8px">Parent: ' + esc_(row.parent_name) + ' · ' + esc_(row.parent_whatsapp) + ' · ' + esc_(row.parent_email) + '</p>' +
    (row.referred_by ? '<p style="font-size:15px;margin:0 0 8px">Referred by: <b>' + esc_(row.referred_by) + '</b> (referral reward once this payment is verified)</p>' : '') +
    '<p style="margin:16px 0"><a href="https://wa.me/' + digits + '" style="display:inline-block;background:#6CD4B1;color:#25282A;font-weight:bold;padding:10px 16px;border-radius:8px;text-decoration:none;border:2px solid #25282A">WhatsApp ' + esc_(row.parent_name) + '</a></p>' +
    '<p style="font-size:13px;color:#62686B">Check the payment in the UPI app for ' + esc_(UPI_ID) + '. When the money is there, set the status to Paid in the Leads tab and add the parent to the WhatsApp community.</p>' +
    '</div>';
  var mail = {
    to: to,
    subject: 'Payment to verify: ' + row.student_name + (shot ? ' · screenshot attached' : ''),
    htmlBody: html,
    name: 'BeOutlier Leads',
    replyTo: row.parent_email || to
  };
  if (shot) mail.attachments = [shot];
  MailApp.sendEmail(mail);
}

/** Parent note: the booking is in, the next step is the WhatsApp community. */
function sendPaymentParentEmail_(row, props) {
  if (!row.parent_email) return;
  var team = props.getProperty('TEAM_EMAIL') || 'teambeoutlier@gmail.com';
  var first = String(row.student_name || '').split(' ')[0] || 'your child';
  var ev = EVENTS[row.program] || { community: 'We will message you on WhatsApp with every update.', noun: 'booking', submitted: 'booking', referral: false };
  var lines = [
    'Hello ' + row.parent_name + ',',
    first + "'s " + ev.submitted + ' for the ' + row.program + ' is submitted. The seat is confirmed once we see the payment.',
    ev.community,
    'Bring a friend: ₹500 when 1 friend books and pays, ₹1,100 for 2 friends, ₹1,800 for 3. Your friend just adds ' + first + "'s name in the booking form.",
    cap_(ev.noun) + ' reference: ' + row.lead_id,
    'Questions? Reply to this email or WhatsApp us on ' + WHATSAPP_DISPLAY + '.'
  ];
  // The referral reward is for the Hackathon only.
  if (!ev.referral) lines = lines.filter(function (l) { return l.indexOf('Bring a friend:') !== 0; });
  var html =
    '<div style="font-family:Arial,sans-serif;color:#25282A;max-width:560px">' +
    '<p style="font:bold 22px Impact,Arial Narrow,sans-serif;letter-spacing:0.5px;margin:0 0 20px">BE OUTLIER</p>' +
    lines.map(function (l) { return '<p style="font-size:15px;line-height:1.5;margin:0 0 14px">' + esc_(l) + '</p>'; }).join('') +
    '<p style="font-size:15px;margin:20px 0 0">BeOutlier<br><span style="color:#62686B">Think.Learn.Create</span></p>' +
    '</div>';
  MailApp.sendEmail({
    to: row.parent_email,
    subject: first + "'s " + ev.submitted + ' is submitted',
    htmlBody: html,
    body: lines.join('\n\n') + '\n\nBeOutlier',
    name: 'BeOutlier',
    replyTo: team
  });
}

// ---------------------------------------------------------------- helpers

function leadsSheet_() {
  var ss = SpreadsheetApp.getActive();
  var sheet = ss.getSheetByName('Leads');
  if (!sheet) sheet = ss.insertSheet('Leads', 0);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
  } else if (String(sheet.getRange(1, HEADERS.length).getValue()) !== HEADERS[HEADERS.length - 1]) {
    // A column was added to HEADERS (e.g. referred_by): write the header row again, nothing else moves.
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  }
  return sheet;
}

/** booking -> Booking */
function cap_(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Text only. Anything that starts like a formula is stored as plain text. */
function clean_(v) {
  var s = v == null ? '' : String(v);
  if (s.length > 1000) s = s.slice(0, 1000);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function col_(name) {
  var n = HEADERS.indexOf(name) + 1;
  var s = '';
  while (n > 0) {
    var m = (n - 1) % 26;
    s = String.fromCharCode(65 + m) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

function safeEqual_(a, b) {
  if (a.length !== b.length) return false;
  var r = 0;
  for (var i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

function esc_(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
