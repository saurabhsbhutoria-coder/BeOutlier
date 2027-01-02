# BeOutlier Website — Build Brief

Read this file fully before building anything. It is the single source of truth for copy, structure and rules.

## 1. What BeOutlier is

An experiential school for teenagers in India. For Summer 2027, programs run in Mumbai, Pune and Goa, and students come from all over India. It does not compete with schools. It adds the layer schools leave out: learning by doing, in front of real people.

The site must feel like an exclusive inner circle that teenagers want in on and parents trust.

## 2. Voice rules (non-negotiable)

- Bold, crisp, brutally honest. Say the fact, then stop.
- Never salesy, never cringe, never anti-school.
- No hyphens or dashes in any copy. No exclamation marks. No emojis anywhere.
- Banned words: unlock, empower, holistic, future ready, 21st century skills, world class, transformative, journey, nurture, potential.
- Banned phrase: "Real money, real customers".
- No stock photos. Only real student photos and videos.
- Every claim must be true. Write "IIT Bombay alumni" (updated 23 November 2026, was "IIT Bombay students"), never "IIT Bombay" alone. The IIT Bombay logo is used only on the Robotics Hackathon tag (see section 14).

## 3. Tech setup

- Next.js + Tailwind, hosted on Vercel, code on GitHub. Domain on GoDaddy, pointed to Vercel.
- Mobile first. Most traffic comes from Meta ads on phones.
- Every form submission goes to a Google Sheet, with an instant alert to the sales team.
- Tracking on every page: Meta Pixel + Conversions API, Google Analytics 4, UTM parameters saved with each lead.
- Landing pages are standalone: no menu, one button, one form. Since 26 November 2026 that same form also opens as a pop up 5 seconds after the page loads (components/form/LeadPopup.tsx), once per visit, never when the visitor is already at the form or has applied. Switch off per page with <FormSection popup={false} />.
- Video first. Student videos autoplay muted and swipe like Reels.

## 4. Design

- Brand palette and references: [to be added by Saurabh].
- Reference for energy and layout: last year's fellowship brochure (coral, navy, mint, off white; heavy condensed display type).
- Reference for exclusivity: thefoundery.in (one line carries the site, visible selection steps, faces with one line each).
- Student / Parent toggle at the top of the Home page. Student mode is loud and fast. Parent mode is calm: outcomes, safety, fees, testimonials.

## 5. Sitemap

Main site: Home, The Code, Programs, Faculty, For Parents, For Schools.

Landing pages:
1. /hackathon — Robotics Hackathon
2. /founders — Founders Fellowship (House of Founders)
   /founders-workshop — Founders Workshop, 9 January 2027 (section 17). For Meta ads; not linked from Home.
3. /engineers — Robotics Fellowship, FLAME (House of Engineers). Residential.
4. /designers — Design and Architecture Fellowship, Goa (House of Designers). Residential.

## 6. Admissions (Summer 2027 programs)

Primary CTA everywhere: **Apply for Summer 2027**

1. Apply.
2. Aptitude test.
3. Screening call.
4. Selection letter, then enrol. Or a rejection letter, with an invitation to apply next year.

BeOutlier decides admission at every campus. Partner schools only collect fees.
Claim: 15% get in. Enforce it as a rule: offer seats to at most 15 of every 100 applicants. Track applications vs offers from day one.

The hackathon is open to all. No test, no call.

---

## 7. Home page

**Top strip**
Robotics Hackathon. Mumbai. 26 and 27 December. 30 seats. [Book a seat] → /hackathon

**Hero** (5 December 2026: desktop now plays a full bleed muted loop from Desktop\Videos\Summer 2025.mp4 with its black frames and letterbox bars removed, public/media/home/hero-desktop.mp4; phones keep the flea market loop)
A school beyond classrooms.
Experiential learning for India's curious teenagers.
[Apply for Summer 2027]

**Ticker**
Not just a summer camp. Not a course. A community. An experiential school.

**01**
Teenagers know a lot.
They rarely get to use it.
Not for lack of ability. For lack of a place to try.
We built that place.

**02. Where it started**
In 2025, 45 teenagers built brands from scratch in 10 days.
They sourced, priced, pitched and sold to strangers.
Some sold out. Some lost money. Every one of them knows why.
[Flea market video]

**03. The houses**
Summer 2027. Three houses. Pick one.

| House | Program | What you do | Details | Link |
|---|---|---|---|---|
| Founders | Founders Fellowship | Build a brand. Pitch investors. Sell it at a live flea market. | 10 days. Day scholar in Mumbai, residential in Pune. Grades 6 to 12. ₹30,000 in Mumbai | /founders |
| Engineers | Robotics Fellowship | Build a working robot with IIT Bombay alumni. Take it home. | 4 days. FLAME University, Pune. Last week of May. Ages 14 to 19. ₹40,000 | /engineers |
| Designers | Design and Architecture Fellowship | Learn architecture by building it, with the Houses of Goa. | 4 days. Goa. First week of June. Ages 14 to 19. ₹40,000 | /designers |

Each card: [Enter the house]

**04. Who you build with**
Not teachers. People who have done it.
[Faces with one line each]

**05. The Outliers**
150+ Outliers so far. This is what they made.
[Alumni faces, what each built, video feed with numbers as overlays]

**06. How you get in**
Applying takes 5 minutes. Getting in doesn't.
1. Apply.
2. Aptitude test. Nothing to memorise.
3. Screening call. We want to hear how you think.
4. A letter. Selected or not. If not, come back next year.
Only 15 out of 100 will make it to the fellowship.

**07. For parents** (toggle)
Everything you'd ask us on a call. Fees. Safety. Supervision. What your child brings home.

**Close**
Average is crowded. Be an Outlier.
[Apply for Summer 2027]

---

## 8. Landing page: Robotics Hackathon (/hackathon)

Rewritten 26 November 2026 to read as a serious build event, not a hobby day (structure from established student hackathons: tracks, format, judging, stakes). Fee changed to ₹7,999 per student (was ₹8,000, changed again 26 November 2026); lunch and evening snacks are included on both days (since 16 December 2026; before that meals were not included).
Solo builds (26 November 2026, later the same day): not a team hackathon. Every student builds their own robot and keeps the full kit. Never write "teams of 3" or "17 teams".

**Hero** (26 November 2026: full bleed video background like Home, public/media/hackathon/, desktop and phone files)
Build a robot that thinks.
[IIT Bombay tag with logo] Mentored by folks from IIT Bombay
Robotics and AI Hackathon. 26 and 27 December. The Green Acres Academy, Chembur.
Grades 6 to 10 (changed 14 December 2026, was ages 14 to 19). Every student builds their own robot. No experience needed.
₹7,999 per student. 30 seats. Booking closes 24 December. [Book a seat]

**Seats and deadline** (30 November 2026, straight under the hero and again in the close)
Booking closes 24 December (extended 20 December 2026 from 19 December; content/programs.ts, deadline), with a days to go countdown. Seats filled out of 30 (cut from 51 on 3 December 2026, after 14 applications were rejected) come live from the booking forms in the Google Sheet (Apps Script action "count", app/api/seats, cached for a minute). It counts forms filled, not payments, plus offline applications BeOutlier has taken (content/programs.ts, seats.offline: 0, set by BeOutlier by 23 December 2026, so only the forms in the Sheet count; update it whenever the offline number changes). If the count cannot load, only the total and the deadline show.

**01. What is at stake** (moved to the top 30 November 2026: parents look for the return first; mint band)
₹20,000 in scholarships (not cash, since 15 December 2026). The top 3 projects win scholarships to Level 2 of the hackathon: a 5 day residential program in Pune, Summer 2027. Decided by the judges at the final demos on Day 2. Podium, as scholarship value: 1st ₹10,000, 2nd ₹6,000, 3rd ₹4,000. Never call it cash or a cash prize. Layout (simplified 15 December 2026): headline, one line "For the top 3 projects, towards Level 2.", three small tags (5 days, residential / Pune / Summer 2027), podium cards show only place and amount, then two light check lines (Best builders: internships with stalwarts in AI and engineering; Win or not: the full kit and a numbered certificate). Say Level 2 once in this section. Techfest is no longer named anywhere on the site.

**02. The challenge** (each track card has its own drawing, components/sections/TrackArt.tsx)
Four problem statements. You take one. Every student builds the same glove and robocar on ESP32 boards, then makes it solve one problem. Each track is a problem engineers are solving right now. (Tracks reworked 26 November 2026 so each one can be built with the kit in section 03. The old tracks, self driving car, robotic arm, face recognition door and waste bin, needed parts the kit does not have.)

| Track | Project | What it does | Kit parts it uses |
|---|---|---|---|
| Human machine interaction | Gesture driven robocar | Tilt your hand and the car follows. Lean forward to go, flatten your hand to stop. | Motion sensor, both ESP32 boards, motor driver |
| Speech AI | Voice commanded robocar | Say go, stop, left or right. The car hears you and obeys. | Microphone, both ESP32 boards, motor driver |
| Machine learning | Custom gesture recognition | Train an AI model on gestures you invent, a circle, a swipe, a shake, and turn each one into a move. | Motion sensor, ESP32, robocar |
| Assistive technology | Hands free mobility | A model wheelchair steered by small hand movements, for people who cannot grip a joystick. | Motion sensor, robocar |

**03. Starting from zero**
You walk in with curiosity. You walk out having built a working robot. No coding or electronics needed. Day 1 opens with training in ESP32 circuits and AI, and every student gets their own kit before the build begins. Already know Arduino? This goes a level up. The ESP32 has WiFi and Bluetooth built in, so your glove talks to your car without a single wire. It is a board most students do not get to use at school. (Hackathon copy says ESP32, never Arduino: BeOutlier, 14 December 2026, because several students already know Arduino.)

**04. Your kit** (from BeOutlier's bill of materials, navator-robocar-kit-bom.docx, 26 November 2026; listed in content/hackathonKit.ts)
The full kit. Yours to keep. 16 components: a glove controller (reads your hand and your voice) and a two wheel robocar that follows it over WiFi.
The glove: motion sensor (BMI270 6 axis IMU), microphone (SPH0645), sensor cable (Qwiic), fabric glove with strap.
The robocar: motor driver (TB6612FNG), 2 geared DC motors (100 RPM BO), wheel set (two 65 mm wheels and a caster), 4 rechargeable AA cells, switched battery holder, leads and mounting set.
For both builds: 2 ESP32 boards (WiFi and Bluetooth built in), 2 power banks, 2 USB cables, 2 mini breadboards, jumper wire set, 2 LEDs and 2 resistors.
Each part has a site drawn illustration (components/sections/KitArt.tsx) until real photos of the kit are added. Prices and suppliers are internal and never shown.

**05. The format** (10 am to 7 pm, both days)
Day 1. Training in ESP32 circuits and AI. You lock in your problem statement. The build begins.
Day 2. Build, test, break, rebuild. Final demos before the judges.

**06. How builds are judged** (DRAFT, for BeOutlier to confirm)
Judged on what works. Not on what was planned. It works, live, in front of the judges. It solves the problem you chose. You can explain every part of how it works. You built it here, yourself, in two days.

**07. What every student takes home** (the prize pool moved up to 01 on 30 November 2026)
Prize or not, nobody leaves empty handed. For every student: a taste of building something cool with AI and circuits; you keep what you build (robot and full kit); a room of geniuses; global exposure; a strong pre collegiate profile; close mentoring (1 mentor for every 9 students).
The certificate: "Signed. Stamped. Numbered." A BeOutlier Certificate of Achievement for every student, naming the robot they built: signed by the program director and the lead mentor, stamped by BeOutlier, numbered one per student. Shown with the certificate template. Never write "globally recognised". Issue the real certificates exactly as the template shows.

**08. Who you build with**
IIT Bombay alumni who build this for fun. (BeOutlier chose to keep this line, 25 November 2026.)
Mentors: Anish Mayanache, Gagan G, Giridhara Datta, Prabhakar J, Woodrow Gonsalves, each with an IIT Bombay badge.

**09. What parents say** (written testimonials, content/testimonials.ts; added 30 November 2026)
Real quotes only, from real parents, with their permission to name them and their child. Never invent, write or polish a quote into existence. The section stays hidden while the list is empty. The hackathon has not run yet, so the first real quotes can come after 27 December, or from parents of past BeOutlier students if labelled as such.

**09 (10 once quotes exist). For parents**
Venue: The Green Acres Academy, Chembur.
Timings: 10 am to 7 pm, both days.
Format: every student builds their own robot.
Included: the full kit, 16 components. Your child keeps it.
Certificate: a numbered BeOutlier certificate, signed and stamped, for every student.
Meals: lunch and evening snacks, both days. Included in the fee.
Supervision: 1 mentor for every 9 students.
Fee: ₹7,999 per student. Paid by UPI as the last step of the booking form.
Booking closes: 24 December, or when all 30 seats are filled.

**Close**
30 seats. Booking closes 24 December.
[Book a seat] [seats filled and days to go]

**Form**
Student name, age (typed as a number, not a dropdown, since 14 December 2026), grade (Grade 6 to Grade 10), school, parent's phone, city. Optional: "Coming with friends? Add their names."

**Payment** (step 3 of 3; simplified 8 December 2026 after parent feedback, no reference number any more)
Step 2 saves the booking to the Sheet (status New). Step 3: BeOutlier's Google Pay QR (public/media/hackathon/upi-qr.png, pays dubeyishan402-1@okicici ₹7,999), the UPI ID as one big tap to copy button, and on phones an "Open a UPI app" button. An optional payment screenshot (shrunk on the phone, emailed to the team as an attachment). A required checkbox "I have paid ₹7,999."; the submit button stays inactive until it is ticked. The booking is confirmed only once the payment reaches BeOutlier. The row's notes get "Marked paid by parent ... (to verify)", the team gets a "Payment to verify" email, the parent an "application is submitted" email. The team checks the UPI app and sets the status to Paid. Settings in content/site.ts (hackathonUpi).
Optional "Referred by a friend? Their name." field in step 1, saved to the referred_by column (added after notes).

**Referral rewards** (8 December 2026, content/site.ts hackathonReferral)
Cash to the student whose friends book and pay: 1 friend ₹500, 2 friends ₹1,100, 3 friends ₹1,800. The friend adds the student's name under "Referred by". Shown only after the application is complete (BeOutlier, 8 December 2026): on the completion page with a ready to forward WhatsApp message, and in the email sent after payment. Never on the landing page. The form's "Referred by" hint does not mention the reward.

**After booking**
/hackathon/complete: "Thank you. You are in." Application submitted; the seat is confirmed once the payment is seen. From here onwards: the parent's WhatsApp number is added to the BeOutlier Robotics Hackathon community for every update. Then the referral rewards and a WhatsApp share button.

---

## 9. Landing page: Founders Fellowship (/founders)

Rebuilt 27 November 2026 to match the hackathon page (full bleed video hero, numbered sections). Tone: a serious fellowship for teenagers, plain and factual, never salesy. Media: hero from Desktop\Videos\Flea 2025.mp4 (desktop) and the Home flea market loop (phone); the market reel (students bargaining with vendors) and the "13 yr old entrepreneurs" reel play in framed players with a sound button; stills from Flea 2025 and Summer 2025. All in content/media.ts (foundersHero, foundersMedia).

**Changes of 28 December 2026 (from BeOutlier; these win over anything older in this section).** Fee ₹30,000 in Mumbai (was ₹40,000). Pune costs more: stay and meals are included, the amount is not decided yet, so it says announced soon. Never quote ₹30,000 without saying Mumbai (feeLine in content/programs.ts). The fee is shown once on the page, in the hero facts, never per campus. Campuses: Mumbai, day scholar: The Green Acres Academy, Chembur; Chatrabhuj Narsee School, Kandivali; Nahar International School, Chandivali; Museum of Solutions, Lower Parel. Pune: Chatrabhuj Narsee School, Amanora, residential, with sports and activities. DSB, JBCN Mulund and Goldcrest are no longer campuses. The Nahar and Museum of Solutions photos are the buildings, from their official websites. The hero says what it is and who it is for in one bold line ("A summer startup program for students in grades 6 to 12."), then "They build their own brand, pitch it to investors and sell it at a live flea market.", then three facts (10 days, ₹30,000 in Mumbai, Mumbai and Pune); the key facts band and the At a glance table are gone from this page, and the 15 of 100 line stays out of the hero (it is told once in How you get in, and in the FAQ). Where Pune students sleep and who supervises at night: not given yet, so the page does not say.

**Redesign of 5 December 2026 (this order is now the page; it supersedes the section list below where they differ).** Built for hierarchy and flow, in the order a parent asks: what is it, does it work, what happens each day, what does my child get, who teaches, where, how to get in, the details, apply. One section head pattern throughout (eyebrow, headline, intro beside it; components/sections/FoundersJourney.tsx).
Hero. Key facts band (10 days; grades 6 to 12; 6 campuses, 5 Mumbai 1 Pune; 11 am to 4 pm, day scholar; ₹40,000, seed capital for every team; 15 of 100). 01 The fellowship, with last summer's numbers (18 brands, ₹5L+ earned, 45 Outliers) and a flea market photo. 02 The 10 days: the journey map, content/foundersJourney.ts. A rail of all the days, then four phase cards, each with its days (masterclass plus what the team does with it that afternoon), "By the end" output, and a photo or reel: Phase 1 Find the problem (Days 1 to 3), Phase 2 Make the numbers work (Days 4 to 6, market reel), Phase 3 Build the brand (Days 7 and 8, the "13 yr old entrepreneurs" pitch reel), Phase 4 Go live (Day 9 Demo Day and the finale, the HD flea market video from Home). The masterclass order is the 10 day list below, unchanged. 03 A day at the fellowship ("Every day, 11 am to 4 pm.", the 11 to 1, 1 to 2, 2 to 4 bar; changed 5 December 2026 because "Learn it at 11" read like an age). 04 What every fellow gets (six icon cards). 05 The finale (flea market, incubators and micro VCs). 06 Mentors. 07 What you take home (certificate). 08 Campuses. 09 How you get in. 10 For parents. Close and form.

**Hero**
Your first startup. Before 18.
Founders Fellowship. 10 days for teenagers in grades 6 to 12.
Mumbai and Pune. Summer 2027. Only 15 of every 100 get in. [Apply for Summer 2027]

**01. The fellowship**
A startup fellowship for teenagers. Ten days, offline, for students in grades 6 to 12. You form a team, build a brand from a blank page, source it, price it, pitch it to investors and sell it to the public. Nothing here is a simulation.

**02. What every fellow gets** (six things, from day 1)
Seed capital (what you earn at the stall is yours). A dedicated mentor (1 for every 9 students, all ten days). Vendor access (wholesale markets; you source and negotiate yourself). 8 masterclasses. The network (mentors, investors, alumni, every cohort after you). Exposure, early (pitching to investors and selling to strangers, years before college).

**03. Start to finish** (never call it a "journey": banned word)
01 Before you start: Selection. Apply, aptitude test, screening call, a letter. Only 15 of every 100 make it.
02 Day 1: Your team. Your mentor. Your seed capital. Orientation on campus.
03 Days 1 to 8: Eight masterclasses. 11 am to 1 pm masterclass, 2 pm to 4 pm workshop on your own brand. Problem solving like a consultant, design thinking, market research with AI tools, pricing and unit economics, sourcing and vendor negotiation, customer personas, branding, how to sell.
04 Day 5: Into the market. The wholesale market on the team's own budget; negotiate with vendors. [market reel]
05 Days 6 to 8: Build the brand. [the "13 yr old entrepreneurs" reel]
06 Day 9: Demo Day. Pitch to investors.
07 The finale: The flea market.
08 After: The strongest teams get a route to capital from incubators and micro VCs. Every fellow gets access to Level 2, the 9 month accelerator.

**04. The flea market**
One city. Every cohort. One market. Every Mumbai campus sells at one grand flea market, and every Pune campus at another. Open to the public. Incubators and micro VCs come to scout the strongest teams and help them with access to capital to take it further as a startup. Some teams sell out. Some lose money. Every team knows why.

**05. Who you learn from**
People who have built things. 1 mentor for every 9 students. [Founders mentors, content/people.ts]

**06. Campuses for Summer 2027** (students pick any one; exact dates to be announced; ₹40,000 at every campus)
Mumbai: DSB International School, Lower Parel. The Green Acres Academy, Chembur. Chatrabhuj Narsee School, Kandivali. JBCN International School, Mulund. Goldcrest International, Vashi, Navi Mumbai.
Pune: Chatrabhuj Narsee School, Amanora.
Each card links to the school on Google Maps (links checked 27 November 2026, in content/programs.ts). School photos (public/media/campuses, added 27 November 2026 with BeOutlier's go ahead): one from each school's official website (DSB Euro Campus building, CNS Kandivali aerial, JBCN Mulund interior render, Goldcrest lab, CNS Amanora building). Green Acres: photo sent by BeOutlier (the building front, replaced 7 December 2026).
Previously hosted at: DSB International School. The Green Acres Academy. The NEXT School. Goregaon Sports Club.

**07. What you take home**
Proof of work. Not proof of attendance. The brand you built and what it earned; a documentation journal; a detailed evaluation report; a numbered BeOutlier certificate, signed and stamped; access to Level 2. [certificate template]

**08. How you get in**
Applying takes 5 minutes. Getting in doesn't. Apply, aptitude test, screening call, a letter. Only 15 out of 100 will make it to the fellowship. Every campus, same bar.

**09. For parents**
Who: teenagers in grades 6 to 12. Format: day scholar, home every evening. Timings: 11 am to 4 pm, for 10 days. Campuses: 5 in Mumbai, 1 in Pune. Dates: announced soon. Lunch: bring a tiffin, or opt into our meal plan. Supervision: 1 mentor for every 9 students. Seed capital: given to every team; what the team earns is theirs. Fee: ₹40,000.

**Close**
Average is crowded.
[Apply for Summer 2027]

**Form**
Student name, grade, school, parent's phone, city, preferred campus (the six campuses above, or "Not sure yet").

---

## 10. Landing page: Robotics Fellowship (/engineers)

**Hero**
Four days on a university campus. One robot you built yourself.
Robotics Fellowship. House of Engineers. Residential. FLAME University, Pune.
Last week of May. Ages 14 to 19. Built with IIT Bombay alumni.
₹40,000. Stay and meals included. 15% get in.
[Apply for Summer 2027]

**What it is**
You live on campus for four days. You learn Arduino circuits and AI from IIT Bombay alumni. Then your team builds a machine that sees, decides and moves, and puts it up against every other team's.

**The four days**
Day 1. Move in. Orientation with your parents. Meet your team. First circuit.
Day 2. Sensors, motors and AI. Pick your build.
Day 3. Build all day. Break it. Fix it.
Day 4. The arena. Every robot competes. Then you take yours home.

**What you could build**
Self driving rover, gesture controlled robotic arm, face recognition lock, smart sorting machine. Your team picks one.

**Before you start**
No experience needed. Bring the curiosity. We bring the rest.

**After dark**
Bonfires. Fun nights. Expeditions. Cultural evenings.
Mentors join in. Nobody's on their phone.

**What you walk away with**
A working robot, yours to keep.
Four days of campus life.
A team you built it with.

**Who you build with**
IIT Bombay alumni who build this for fun.
[Faces with one line each]

**For parents**

| | |
|---|---|
| Stay | On the FLAME campus. 3 students per room. |
| Meals | All included. |
| Arrival | You drop your child at campus and stay for the Day 1 orientation. |
| Supervision | 1 mentor for every 9 students. Wardens on duty. |
| Safety | Doctor and medical team on campus. Security team. CCTV surveillance. |
| Evenings | Supervised cultural activities, expeditions and bonfire nights with mentors. |
| Fee | ₹40,000. |

**How you get in**
Same four steps. Only 15 out of 100 will make it to the fellowship.

**Close**
Four days. One campus. Limited rooms.
[Apply for Summer 2027]

**Form**
Student name, age, school, parent's phone, city.

---

## 11. Landing page: Design and Architecture Fellowship (/designers)

**Hero**
Four days in Goa. Learn architecture by building it.
Design and Architecture Fellowship. House of Designers. Residential. In collaboration with the Houses of Goa.
First week of June. Ages 14 to 19. ₹40,000. Stay and meals included. 15% get in.
[Apply for Summer 2027]

**What it is**
You study how Goa was built. You walk its heritage lanes. Then your team designs and builds something of its own, by hand.

**The four days**
Day 1. Arrive. Orientation with your parents. Inside the Houses of Goa museum.
Day 2. Heritage expedition and cultural walk. Sketch what you see. Get your brief.
Day 3. Design and build. Hands on, real materials.
Day 4. Show your work. Defend your design. Best one wins. Then home.

**What you build**
An architectural project for a real space in Goa, and an artistic piece made with your own hands.
It stays in Goa. That's the point of building it for Goa.

**Before you start**
No experience needed. Bring the curiosity. We bring the rest.

**After dark**
Bonfires. Fun nights. Expeditions. Cultural evenings.
Mentors join in. Nobody's on their phone.

**Who you build with**
The Houses of Goa team, founded by architect Gerard da Cunha.
[Faces with one line each]

**For parents**

| | |
|---|---|
| Stay | International Centre Goa. 3 students per room. |
| Meals | All included. |
| Arrival | You drop your child off and stay for the Day 1 orientation. |
| Supervision | 1 mentor for every 9 students. Wardens on duty. |
| Safety | Doctor and medical team on site. Security team. CCTV surveillance. |
| Evenings | Supervised cultural activities, expeditions and bonfire nights with mentors. |
| Fee | ₹40,000. |

**How you get in**
Same four steps. Only 15 out of 100 will make it to the fellowship.

**Close**
Four days. One coast. Limited rooms.
[Apply for Summer 2027]

**Form**
Student name, age, school, parent's phone, city.

---

## 12. Still to fill

- Brand palette, fonts and reference sites
- Founders Fellowship: remaining campuses, dates and fee per campus
- Mentor and faculty faces with one line each, for all pages
- Alumni numbers and student videos for the Home page
- For Parents, For Schools, The Code and Faculty pages (not written yet)

---

## 13. Decisions and brand tokens (added 19 November 2026)

**Brand tokens** (updated 22 November 2026: light, BeOutlier specific; inspired by the "BeOutlier Summer 2027" reference, without its loader, quiz or orange)

| Token | Hex | Use |
|---|---|---|
| White | #FFFFFF | Main ground |
| Ink (charcoal) | #25282A | Type, dark bands (hackathon drop, The Outliers, After dark, footer), buttons |
| Mint | #6CD4B1 | Header, hero and close bands, the outlier dot, button text on ink |
| Mint deep | #2A7D62 | Mint for text on white |
| Sand | #D9CBB8 | Parents band, form band |
| Linen | #F3EEE6 | Quiet alternate band |

Not used: #E99A62 (orange).

Motif: the outlier. A single mint dot that stands apart: it prefixes every section label, replaces the full stop in the hero line, and is the hero of the "How you get in" graph (a crowd of dots and the one that breaks away).

Logo: the original BeOutlier logo. public/brand/logo.webp and logo.png are the transparent cut; it sits on mint (its native ground) or charcoal, never on white.

Type: Anton for headlines (uppercase, stacked). Inter Tight for everything else. Square corners, hairline rules, ink block buttons with mint text and a sliding arrow.

Houses: expandable panels. Desktop: side by side, hover or focus widens one and brings its photo to colour. Phone: stacked bars, tap to open, one always open. Engineers and Designers use flea market photos as stand ins until real program photos exist.

**Forms (every program)**
Student name, age, grade, school, board, city, parent name, phone number, email. Founders adds preferred campus. Hackathon adds the optional friends field. A consent checkbox is required to submit.

**Founders Fellowship** dates and fees: to be disclosed later. Show "Dates and fees announced soon" style placeholders, never a guessed number.

**Hackathon payment**: paid online at booking. The booking form collects details, then sends the parent to the payment page. Gateway to be added by BeOutlier.

**Confirmed true and cleared**: Every school named under "Previously hosted at".

**Copy changes**: "Applying takes 5 minutes." 45 teenagers in 2025. 150+ Outliers so far.

**Privacy and terms**: drafted by the build, reviewed by BeOutlier before launch.

---

## 14. Home page changes (22 November 2026)

**Order:** top strip, hero, ticker, 01, 02 Where it started, numbers, Robotics Hackathon (just above the houses), 03 houses, 04 who you build with, 05 student interviews, 06 parent testimonials, 07 what you take home, 08 how you get in, 09 for parents, close.

**02. Where it started:** vision line "A generation of problem solvers and change makers who dare to question, and create." The 2025 story stays word for word. The flea market video (same as the phone hero) plays in its own frame.

**Numbers:** 18 brands built by students. ₹5L+ earned by their brands. 45 Outliers in the community. 15% acceptance rate. (The 150+ figure is removed.)

**Robotics Hackathon block:** the dates in their own container (Sat 26 and Sun 27 December), venue, timings, ages, fee, seats. Tag: "Mentored by folks from IIT Bombay" (changed 26 November 2026) with the IIT Bombay logo. The logo is allowed on this tag only, at BeOutlier's request. Switch the logo off in content/site.ts (iitBombayTag.showLogo).

**05 and 06:** four student reels from @beoutlier.in (hosted on the site since 23 November 2026, because tracking protection blocks Instagram embeds in several browsers; line "Straight from @beoutlier.in") and seven parent testimonials (seven clips added 23 November 2026, line "Seven families. Unscripted."), each a horizontal slider of framed videos with arrows. Slots live in content/media.ts.

**04. Mentors (added 23 November 2026):** ten mentors in content/people.ts, each with a photo and one line, taken from their own LinkedIn or Instagram profile. Shown in one framed container as a two row slider, five per row on desktop. No keyword tags. Status at IIT Bombay as their profiles show it: Suraj Racha is an alumnus (dual degree 2018 to 2023, now PhD); Anish Mayanache (MTech, to 2028) and Anmol Sureka (BTech, to 2028) are current students. A mentor's line may name their IIT Bombay degree; that is not "IIT Bombay" alone.

**07. What you take home:** certificate template. Every student keeps the project they built, a documentation journal, a detailed evaluation report, and access to the Level 2 Accelerator program.

**Changes of 23 November 2026 (evening):**
- Never write "2025" on the site. Say "Last Summer" ("Last Summer, 45 teenagers built brands from scratch in 10 days.").
- 09. For parents on Home is short and vision led: "Summer 2027 is Level 1.", one paragraph on building something real and a strong profile, four facts (three houses, fee per house, format, supervision), then the pathway: Level 1 (Summer 2027), Level 2 (a 9 month accelerator to go deeper and learn the skill sets), Level 3 (internships around the world, across diverse industries). Full house by house details live on /parents and the landing pages only.
- Certificate: AIM (NITI Aayog) and MCA logos are ready but switched off (content/site.ts, certificateLogos.show) until BeOutlier confirms written permission, because both carry the State Emblem of India.
- Sections fade up gently as they scroll into view (components/ui/ScrollMotion.tsx), off for reduced motion.

**Changes of 23 November 2026 (night):**
- Menu: Programs, Mentors, Stories, For Parents, FAQs (each a section of Home) and About Us. The Code and For Schools are off the menu, footer and sitemap (the pages still exist, unlinked). The footer has an Explore column with every key Home section.
- Corners: video cards, mentor cards, FAQ items and About cards are rounded (soft frame, video inset). Buttons and section blocks stay square.
- Mentors: each in its own rounded card, two rows that slide together. No count label.
- 10. FAQs on Home (content/faq.ts), built only from facts in this file and content/programs.ts.
- About Us (/about): what BeOutlier is, the vision, how it started (Last Summer, the orientation where 70 came against 25 expected, 45 teenagers, the flea market), the numbers, the three levels, the founding team (Saurabh Bhutoria: product, student experience and brand; Ishan Dubey: sales and partnerships) and the mentors (advisors removed 27 November 2026). Team, the orientation and host schools come from BeOutlier's One Pager (content/about.ts). Founder photos: initials until real photos are added.

**Programs:** Founders Fellowship is ₹30,000 in Mumbai, Pune fee to come (28 December 2026); the other two houses are ₹40,000. Founders Fellowship is day scholar in Mumbai and residential in Pune; Robotics Fellowship and Design and Architecture Fellowship are residential. "Residential" is the format, never part of the name.

## 15. Unpublished landing pages (26 November 2026)

/engineers (Robotics Fellowship) and /designers (Design and Architecture Fellowship) are offline: each redirects to the houses on Home (/#houses), temporarily, and is left out of the sitemap. Both houses stay on Home and /programs exactly as before; their "Enter the house" button is replaced by a "Coming soon" mark (not a link), and the footer lists them with "Coming soon". The thank you page after a hackathon booking no longer links to /engineers. The /apply form still offers all three houses on purpose (BeOutlier, 26 November 2026), so interest in Engineers and Designers keeps coming in. To publish a page again, set `published: true` on it in content/programs.ts.

## 16. Search and AI answer engines (17 December 2026)

Two enrolments came from parents who found BeOutlier through ChatGPT. Every page is built to be read by Google and by AI answer engines.

- **One host: https://beoutlier.in.** Canonicals, og:url, the sitemap, robots.txt, llms.txt and the JSON-LD all use the apex. Never write www.beoutlier.in in code. In Vercel, the apex must be the primary domain and www must redirect to it.
- **Titles, descriptions, breadcrumb names and "last updated" dates live in content/seo.ts.** Titles 60 characters or fewer as they render, descriptions 150 to 160, all unique. Change a page's facts, change its `updated` date: it drives the sitemap, the visible "Last updated" and dateModified.
- **Headings:** one H1 per page, in plain words with the search phrase (for example "Robotics and AI Hackathon for school students in Mumbai"). The big stacked display line under it is styled text (`<Stack as="p">`). Section labels are the H2s (`<Eyebrow as="h2">`). Stack puts a real space between its lines; never break heading lines with spans or `<br />` without a space.
- **Structured data:** lib/structuredData.ts, rendered by components/seo/JsonLd.tsx. Organization and WebSite sitewide; EducationEvent on /hackathon (its offer follows lib/hackathon.ts and is removed after the event); Course on /founders; ItemList of Courses on /programs; FAQPage wherever the Faq component renders; BreadcrumbList on every page except Home; Person on /faculty. Nothing in it may state a fact the page does not show. No Review or AggregateRating until real reviews are on the page.
- **FAQs:** content/faq.ts (hackathonFaqs, foundersFaqs, parentFaqs). Written the way a parent asks ChatGPT, answered only with facts on the site.
- **Hackathon lifecycle:** lib/hackathon.ts reads the hackathon's `deadline` and `event` in content/programs.ts. Open: form, seat counter, countdown. After the deadline: no form, no counter, "Booking closed". After the event: a recap and a "Join the waitlist for the next edition" form (stored as "Robotics Hackathon waitlist", form_type waitlist, never counted as a seat). The page re renders every hour.
- **No bracketed placeholders, ever.** `npm run build` runs scripts/placeholder-check.mjs and fails if any page shows text like [REFUND POLICY]. Hide a section until its facts exist.
- **Checks:** `npm run validate:seo` against a running build (titles, descriptions, canonicals, one H1, alt text, JSON-LD). After each production deploy, `npm run indexnow` tells Bing (which ChatGPT search uses) what changed.
- **llms.txt and llms-full.txt** are generated from the content files (lib/llms.ts). Never edit them by hand.
- **robots.txt** allows every search and AI crawler by name (Googlebot, Bingbot, GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Claude-SearchBot, Google-Extended, Applebot-Extended).
- **Legal entity:** NT Educare LLP, 27, 1st Floor, Patel Shopping Centre, Opposite Malad Subway, Malad West, Mumbai 400064 (content/seo.ts, legalEntity).
- **Facts from BeOutlier, 17 December 2026:** The Green Acres Academy is at Sindhi Society, Chembur, Mumbai 400071 (content/programs.ts, venueAddress). No refunds once a seat is confirmed. Students' activity and what they build are recorded and posted on BeOutlier's social media and website; never used for commercial purposes without the parent's consent. The Green Acres campus meets child care requirements, and medical help is on the ground during the hackathon. These appear in Terms, the hackathon "For parents" table and the FAQs. The conduct rules in Terms were drafted by the build at BeOutlier's request.
- **More facts from BeOutlier, 17 December 2026:** disputes go to the courts in Mumbai, including the Bombay High Court. Application and booking data is kept for 3 months after the program ends. Data requests and grievances are answered within 5 working days; grievances go to the Grievance team at team@beoutlier.in. Founders Day 1: orientation and ice breakers, every student gets the BO kit, a journal and a goodie bag, then unconventional problem solving through activities. The liability terms and the cookies section of Privacy were drafted by the build at BeOutlier's request. LinkedIn, Facebook and YouTube links will come later: add them to sameAs in lib/structuredData.ts and to the footer when they do.

## 17. Landing page: Founders Workshop (/founders-workshop, 23 December 2026)

One morning, the prequel to the Founders Fellowship. Meta ads land here, learn about the workshop and the fellowship, and register for ₹99. Same structure as /hackathon (video hero, numbered sections, one registration window, completion page), with the media of /founders. Concise.

**Facts from BeOutlier:** Saturday 9 January 2027, 10:30 am to 12 pm. Chatrabhuj Narsee School, Kandivali, Mumbai. Grades 6 to 10. ₹99 per student. Parents can come along. Students solve real business scenarios and case studies as founders. Mentors: startup founders and IIM alumni (Roshan Vadassery, Anam Fatima, Sumit Jethwa, Simran Shah, Smeet Boricha).

**Order** (cut down 23 December 2026, because the facts were repeated): hero (components/sections/WorkshopHero.tsx: headline, one line, the button, then four facts: when, where, who, fee), 01 The workshop (four founder questions), 02 Mentors, 03 The prequel (what the fellowship is, market reel, link to /founders), 04 For parents (school photo with map, FAQs), close. Say each fact once in the hero. No separate facts band, no details table, no form section at the bottom. Keep the page short.

The four founder questions (price, customer, vendor, falling sales) are examples written by the build, for BeOutlier to confirm. No seat count, certificate, food or closing date is stated, because none was given: add them only when BeOutlier supplies them. Registration closes by itself when the workshop starts (lib/workshop.ts).

**Registration** (simplified 23 December 2026 at BeOutlier's request): it is a one morning workshop, so write "registration" and "reserve", never "application" or "booking". Every button says "Reserve my spot" and opens one window (components/form/RegisterPopup.tsx, QuickRegister.tsx), which also opens by itself about 3 seconds after every landing (BeOutlier asked for within 5 seconds), unless that browser has already registered. /founders-workshop#reserve opens it at once. Two short screens in that window (fields set by BeOutlier, 23 December 2026, exactly these seven): 1. student's full name, grade, age, school, parent's full name, phone number, email, then "Continue to payment", which saves the details to the Sheet. 2. The ways to pay (components/form/UpiPay.tsx, see Payment below), and "I have paid ₹99. Reserve my spot", which marks the row paid, to verify. The payment confirms the registration. No board, city, screenshot or tick box: consent is the line under the first button. The UPI app buttons put the registration reference in the payment note. The parent gets two emails (details in, then registration submitted).

**Payment:** public/media/workshop/upi-qr-99.png and workshopUpi in content/site.ts, the same UPI ID as the hackathon with ₹99 filled in. Rebuilt 2 January 2027 because parents could not pay: on phones, one button each for Google Pay, PhonePe, Paytm and any other UPI app, then the UPI ID and, below it, the phone number 91675 77547 (pay to a phone number in any UPI app), each copied with one tap; the QR is folded away, since a phone cannot scan its own screen. Every app button also copies the phone number and then says what to do if the app did not open or declined, because Instagram's and Facebook's browsers may not open UPI apps, and UPI apps may decline links that pay a personal UPI ID. The lasting fix is a business UPI ID: when BeOutlier has one, change workshopUpi and the QR. No referral reward. The emails come from EVENTS in google-apps-script/Code.gs (live as version 8 since 23 December 2026). Always redeploy the script from teambeoutlier@gmail.com, which owns it, so emails keep coming from that address.
