import Countdown from "@/components/Countdown";
import ShareButton from "@/components/ShareButton";

const RACE_DATE_DISPLAY = "June 13, 2026";
const RACE_LOCATION = "Boulder, Colorado";

const segments = [
  {
    icon: "🏊",
    label: "Swim",
    miles: 1.2,
    color: "from-blue-600 to-cyan-500",
    borderColor: "border-blue-500/30",
    description: "1.2 miles in Boulder Reservoir",
  },
  {
    icon: "🚴",
    label: "Bike",
    miles: 56,
    color: "from-orange-600 to-amber-500",
    borderColor: "border-orange-500/30",
    description: "56 miles through the Rockies",
  },
  {
    icon: "🏃",
    label: "Run",
    miles: 13.1,
    color: "from-red-600 to-rose-500",
    borderColor: "border-red-500/30",
    description: "13.1 miles — a half marathon finish",
  },
];

const charities = [
  {
    name: "Charity Placeholder 1",
    tagline: "Coming soon — cause to be announced",
    icon: "💙",
    description:
      "We're finalizing our charity partners. This spot will feature an organization making a real difference.",
  },
  {
    name: "Charity Placeholder 2",
    tagline: "Coming soon — cause to be announced",
    icon: "💚",
    description:
      "Another worthy cause will be featured here. Stay tuned for the full reveal.",
  },
  {
    name: "Charity Placeholder 3",
    tagline: "Coming soon — cause to be announced",
    icon: "❤️",
    description:
      "The third charity partner will be announced soon. Each mile I race goes toward something meaningful.",
  },
];

const steps = [
  {
    step: "01",
    title: "Race Day — June 13",
    body: "I toe the line at Ironman 70.3 Boulder: 1.2-mile swim, 56-mile bike, 13.1-mile run.",
  },
  {
    step: "02",
    title: "$100 Per Mile",
    body: "For every mile I complete, $100 goes to the selected charities. Finish all 70.3 miles = $7,030 donated.",
  },
  {
    step: "03",
    title: "Your Cheer Fuels It",
    body: "Share this page, spread the word, and follow along race day. Every share amplifies the impact.",
  },
];

export default function Home() {
  const totalMiles = 70.3;
  const dollarPerMile = 100;
  const maxDonation = totalMiles * dollarPerMile;

  return (
    <div className="min-h-screen bg-[#080810] text-white">
      {/* ── NAV ── */}
      <nav className="fixed top-0 inset-x-0 z-50 glass border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="font-black text-lg tracking-tight">
            <span className="text-gradient">IRONMAN</span>{" "}
            <span className="text-gray-400 font-normal text-sm">70.3</span>
          </span>
          <a
            href="#charities"
            className="text-sm font-semibold text-orange-400 hover:text-orange-300 transition-colors"
          >
            See Charities →
          </a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 pb-16 overflow-hidden">
        {/* background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-red-700/10 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
          {/* badge */}
          <div className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 text-sm font-medium text-orange-300">
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse-slow" />
            Race Day: {RACE_DATE_DISPLAY} · {RACE_LOCATION}
          </div>

          {/* headline */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black leading-none tracking-tight">
            <span className="block text-white">Every Mile.</span>
            <span className="block text-gradient">Every Dollar.</span>
          </h1>

          <p className="text-lg sm:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            I&apos;m racing{" "}
            <span className="text-white font-semibold">Ironman 70.3 Boulder</span>{" "}
            and pledging{" "}
            <span className="text-orange-400 font-bold">$100 for every mile</span>{" "}
            I complete — up to{" "}
            <span className="text-gradient-gold font-black text-3xl">
              ${maxDonation.toLocaleString()}
            </span>{" "}
            donated to charity.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#pledge"
              className="rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 px-8 py-4 font-bold text-lg transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(249,115,22,0.4)] active:scale-100"
            >
              See the Pledge
            </a>
            <a
              href="#charities"
              className="rounded-2xl glass glass-hover px-8 py-4 font-semibold text-lg text-gray-300"
            >
              View Charities
            </a>
          </div>

          {/* countdown */}
          <div className="pt-6 space-y-4">
            <p className="text-gray-500 text-sm uppercase tracking-widest font-semibold">
              Race starts in
            </p>
            <Countdown />
          </div>
        </div>

        {/* scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600 animate-bounce">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <svg width="16" height="24" viewBox="0 0 16 24" fill="none">
            <path d="M8 0v20M1 13l7 7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </section>

      {/* ── PLEDGE / HOW IT WORKS ── */}
      <section id="pledge" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-3">
            <p className="text-orange-400 text-sm uppercase tracking-widest font-bold">How it works</p>
            <h2 className="text-4xl sm:text-5xl font-black">The Pledge</h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Simple math. Real impact. Every mile I race on June 13 turns into a dollar for good.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 mb-20">
            {steps.map(({ step, title, body }) => (
              <div key={step} className="glass glass-hover rounded-2xl p-8 space-y-4">
                <span className="text-5xl font-black text-gradient-gold opacity-50">{step}</span>
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="text-gray-400 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>

          {/* big stat */}
          <div className="glass rounded-3xl p-10 sm:p-16 text-center space-y-4 border border-orange-500/20">
            <p className="text-gray-400 uppercase tracking-widest text-sm font-semibold">Maximum Donation</p>
            <div className="text-7xl sm:text-9xl font-black text-gradient">
              ${maxDonation.toLocaleString()}
            </div>
            <p className="text-gray-300 text-xl">
              {totalMiles} miles ×{" "}
              <span className="text-orange-400 font-bold">${dollarPerMile}/mile</span>
            </p>
          </div>
        </div>
      </section>

      {/* ── RACE BREAKDOWN ── */}
      <section className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-3">
            <p className="text-orange-400 text-sm uppercase tracking-widest font-bold">The Course</p>
            <h2 className="text-4xl sm:text-5xl font-black">Race Breakdown</h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Ironman 70.3 is three disciplines, one day, zero excuses.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {segments.map(({ icon, label, miles, color, borderColor, description }) => {
              const pledge = miles * dollarPerMile;
              return (
                <div
                  key={label}
                  className={`glass glass-hover rounded-2xl p-8 space-y-5 border ${borderColor}`}
                >
                  <div className="text-5xl">{icon}</div>
                  <div>
                    <p className="text-gray-400 text-sm uppercase tracking-widest font-semibold mb-1">
                      {label}
                    </p>
                    <p className={`text-5xl font-black bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
                      {miles}
                      <span className="text-2xl font-bold"> mi</span>
                    </p>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
                  <div className="pt-2 border-t border-white/5">
                    <p className="text-gray-500 text-xs uppercase tracking-widest">Pledge value</p>
                    <p className="text-2xl font-black text-gradient-gold">
                      ${pledge.toLocaleString()}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* total bar */}
          <div className="mt-10 glass rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-gray-400 text-sm uppercase tracking-widest font-semibold">Total Distance</p>
              <p className="text-4xl font-black">{totalMiles} miles</p>
            </div>
            <div className="text-gray-600 text-3xl hidden sm:block">→</div>
            <div>
              <p className="text-gray-400 text-sm uppercase tracking-widest font-semibold">At $100/mile</p>
              <p className="text-4xl font-black text-gradient">${maxDonation.toLocaleString()}</p>
            </div>
            <div className="text-gray-600 text-3xl hidden sm:block">→</div>
            <div>
              <p className="text-gray-400 text-sm uppercase tracking-widest font-semibold">Goes to</p>
              <p className="text-2xl font-bold text-orange-400">Charity</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CHARITIES ── */}
      <section id="charities" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-3">
            <p className="text-orange-400 text-sm uppercase tracking-widest font-bold">Where it goes</p>
            <h2 className="text-4xl sm:text-5xl font-black">The Causes</h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Charity partners will be announced soon. Each organization was chosen because they create
              real, lasting change.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {charities.map(({ name, tagline, icon, description }) => (
              <div
                key={name}
                className="glass glass-hover rounded-2xl p-8 space-y-5 border border-white/5 flex flex-col"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-3xl">
                  {icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{name}</h3>
                  <p className="text-orange-400/70 text-sm mt-1 font-medium">{tagline}</p>
                </div>
                <p className="text-gray-400 leading-relaxed text-sm flex-1">{description}</p>
                <div className="pt-4 border-t border-white/5">
                  <span className="inline-flex items-center gap-2 text-xs text-gray-600 uppercase tracking-widest font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500/40 animate-pulse-slow" />
                    Announcement coming
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ATHLETE SECTION ── */}
      <section className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-3xl">
            🏅
          </div>
          <h2 className="text-4xl sm:text-5xl font-black">About the Athlete</h2>
          <p className="text-gray-300 text-lg leading-relaxed">
            I&apos;m Rohit — and on June 13, 2026, I&apos;ll race Ironman 70.3 Boulder to prove that
            endurance and generosity can go hand in hand. This is my pledge: every mile I complete
            translates directly into a donation. No matter the conditions, the hills, or the heat —
            I finish, you impact.
          </p>
          <div className="glass rounded-2xl p-6 inline-block">
            <p className="text-gray-400 text-sm uppercase tracking-widest font-semibold mb-2">Race Day</p>
            <p className="text-3xl font-black text-white">June 13, 2026</p>
            <p className="text-orange-400 font-medium mt-1">{RACE_LOCATION}</p>
          </div>
        </div>
      </section>

      {/* ── SHARE CTA ── */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="glass rounded-3xl p-12 sm:p-20 text-center space-y-8 border border-orange-500/20 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-orange-600/10 rounded-full blur-[80px]" />
            </div>
            <div className="relative z-10 space-y-6">
              <p className="text-orange-400 text-sm uppercase tracking-widest font-bold">Spread the word</p>
              <h2 className="text-4xl sm:text-6xl font-black leading-tight">
                Help me{" "}
                <span className="text-gradient">go the distance</span>
              </h2>
              <p className="text-gray-300 text-lg max-w-xl mx-auto">
                Share this page with friends, family, and fellow triathlon fans. The more people cheering,
                the more we raise.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
                <ShareButton />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-600 text-sm">
          <p>
            <span className="font-bold text-gray-400">Rohit&apos;s Ironman 70.3 Fundraiser</span>{" "}
            · {RACE_DATE_DISPLAY} · {RACE_LOCATION}
          </p>
          <p>$100 per mile · Up to ${maxDonation.toLocaleString()} donated</p>
        </div>
      </footer>
    </div>
  );
}
