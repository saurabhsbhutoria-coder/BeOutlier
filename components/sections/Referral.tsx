import { formatINR } from "@/content/programs";
import { hackathonReferral } from "@/content/site";

/** The three referral tiers as cards. tone dark for ink bands, light for mint or white. */
export function ReferralTiers({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <ol className="grid gap-3 sm:grid-cols-3">
      {hackathonReferral.tiers.map((t, i) => {
        const top = i === hackathonReferral.tiers.length - 1;
        return (
          <li
            key={t.friends}
            className={`rounded-[22px] p-6 sm:p-7 ${
              top
                ? "bg-mint text-ink"
                : dark
                  ? "border border-white/20 bg-white/5 text-white"
                  : "border border-ink/15 bg-white text-ink"
            }`}
          >
            <p className={`label ${top ? "text-ink/65" : dark ? "text-white/60" : "text-ink/55"}`}>
              {t.friends} {t.friends === 1 ? "friend books" : "friends book"}
            </p>
            <p className="display mt-4 text-5xl sm:text-6xl">{formatINR(t.reward)}</p>
            <p className={`mt-2 text-sm ${top ? "text-ink/75" : dark ? "text-white/65" : "text-ink/60"}`}>Cash, to you</p>
          </li>
        );
      })}
    </ol>
  );
}

/** The referral band for the hackathon page, straight after the prize pool. */
export function ReferralBand() {
  const max = hackathonReferral.tiers[hackathonReferral.tiers.length - 1].reward;
  return (
    <section className="on-dark bg-ink text-white" id="referral">
      <div className="shell py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div>
            <p className="label flex items-center gap-2.5 text-mint">
              <span className="dot" aria-hidden="true" />
              Bring your friends
            </p>
            <h2 className="display mt-5 text-[2.6rem] leading-[0.95] sm:text-6xl">
              Earn up to {formatINR(max)}
              <br />
              in cash.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-snug text-white/75">
              When a friend books and pays, they add your name in the booking form under &ldquo;Referred by&rdquo;. The more
              friends who book, the bigger the reward.
            </p>
          </div>
          <ReferralTiers />
        </div>
      </div>
    </section>
  );
}
