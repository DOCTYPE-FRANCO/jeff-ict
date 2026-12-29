import { useState } from "react";

// Edit these details to make the site yours.
const mentor = {
  name: "JEFF ICT",
  whatsapp: "2349112510734", // country code + number, no "+" or spaces
  email: "hello@example.com",
};

const lessons = [
  ["Read the chart", "Market structure, key levels and candlesticks, without a screen full of indicators."],
  ["Plan the trade", "Set your entry, stop loss and target before you click buy or sell."],
  ["Protect your capital", "Position sizing and limits that keep one bad day from emptying your account."],
  ["Manage yourself", "Journaling and routines to handle fear, greed and revenge trading."],
];

const plans = [
  ["Group class", "Weekly live sessions and chart reviews with other students.", "Add price"],
  ["One-on-one", "Private sessions built around your own trades and journal.", "Add price"],
];

// Illustrative candles: [wick top, wick height, body top, body height, rising]
const candles = [
  [150, 70, 165, 40, false], [140, 80, 150, 55, true], [110, 75, 125, 45, true],
  [115, 65, 130, 35, false], [80, 90, 95, 60, true], [50, 80, 65, 50, true],
  [30, 70, 42, 40, true],
];

const levels = [
  ["Target", "top-6 border-emerald-600 text-emerald-700"],
  ["Entry", "top-32 border-slate-400 text-slate-600"],
  ["Stop loss", "top-56 border-rose-500 text-rose-600"],
];

const steps = [
  ["Say hello", "Tell us your experience level and what you’re struggling with."],
  ["Get your roadmap", "We agree on what to study first and how often to meet."],
  ["Practise on demo", "Apply each lesson without risking real money."],
  ["Review and refine", "Go through your journal together and fix recurring mistakes."],
];

const faqs = [
  ["Do I need experience?", "No. Lessons can start from the very basics."],
  ["How much money do I need?", "None to begin. You can practise on a free demo account."],
  ["Do you sell signals or manage accounts?", "No. The goal is to teach you to make your own decisions."],
  ["Will I make profit?", "No one can promise that. Trading carries a real risk of loss."],
];

const chat = `https://wa.me/${mentor.whatsapp}`;
const button =
  "inline-block rounded-md bg-emerald-700 px-5 py-3 font-medium text-white hover:bg-emerald-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2";
const wrap = "mx-auto max-w-5xl px-6";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen scroll-smooth bg-slate-50 text-slate-900 antialiased">
      <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white">
        <header className={`${wrap} relative flex items-center justify-between py-6`}>
          <a href="#" className="text-3xl font-bold">{mentor.name}</a>
          <button
            type="button"
            className="rounded-md p-2 text-slate-300 hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg
              aria-hidden="true"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18 18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
          <nav
            id="primary-navigation"
            className={`${menuOpen ? "flex" : "hidden"} absolute left-6 right-6 top-full z-10 flex-col gap-4 rounded-lg bg-slate-900 p-4 text-sm text-slate-300 shadow-lg md:static md:flex md:flex-row md:gap-6 md:bg-transparent md:p-0 md:shadow-none`}
          >
            <a href="#learn" className="hover:text-emerald-300" onClick={() => setMenuOpen(false)}>Lessons</a>
            <a href="#plans" className="hover:text-emerald-300" onClick={() => setMenuOpen(false)}>Mentorship</a>
            <a href="#contact" className="hover:text-emerald-300" onClick={() => setMenuOpen(false)}>Contact</a>
          </nav>
        </header>

        <section className={`${wrap} grid items-center gap-12 py-16 md:grid-cols-2 md:py-24`}>
          <div>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Learn to trade with a plan, not a guess.
            </h1>
            <p className="mt-5 max-w-md text-lg text-slate-300">
              Practical mentorship for beginners and struggling traders, focused on risk first.
            </p>
            <a href={chat} className={`${button} mt-8`}>Chat on WhatsApp</a>
          </div>

          <figure className="rounded-2xl bg-white p-6 pt-10 text-slate-900 shadow-2xl shadow-emerald-500/20">
            <div className="relative h-64" aria-hidden="true">
              {levels.map(([label, style]) => (
                <div key={label} className={`absolute inset-x-0 border-t border-dashed ${style}`}>
                  <span className="absolute right-0 -top-5 text-xs">{label}</span>
                </div>
              ))}
              <div className="absolute inset-y-0 left-0 right-16 flex justify-between">
                {candles.map(([wt, wh, bt, bh, up], i) => (
                  <div key={i} className="relative w-5">
                    <div className="absolute left-1/2 w-px bg-slate-500" style={{ top: wt, height: wh }} />
                    <div
                      className={`absolute w-full rounded-sm ${up ? "bg-emerald-600" : "bg-rose-500"}`}
                      style={{ top: bt, height: bh }}
                    />
                  </div>
                ))}
              </div>
            </div>
            <figcaption className="mt-3 text-sm text-slate-500">
              Every trade has an exit planned before the entry. Illustration only.
            </figcaption>
          </figure>
        </section>

      </div>

      <main>
        <section id="learn" className={`${wrap} py-16`}>
          <h2 className="text-2xl font-semibold">What you’ll learn</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {lessons.map(([title, text]) => (
              <li key={title} className="rounded-xl border-t-4 border-emerald-600 bg-white p-6 shadow-md">
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-slate-600">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="bg-emerald-50 py-16">
          <div className={`${wrap} grid gap-10 md:grid-cols-2`}>
            <div>
              {/* Replace this box with <img src="/mentor.jpg" alt={mentor.name} /> */}
              <div className="flex h-72 items-center justify-center rounded-2xl bg-emerald-200 text-emerald-900">
                Your photo here
              </div>
              <h2 className="mt-6 text-2xl font-semibold">Meet your mentor</h2>
              <p className="mt-3 text-slate-600">
                Add your story here: how long you’ve traded, how you teach and who you help best.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold">How it works</h2>
              <ol className="mt-6 space-y-6">
                {steps.map(([title, text], i) => (
                  <li key={title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-700 font-semibold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold">{title}</h3>
                      <p className="text-slate-600">{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="plans" className={`${wrap} py-16`}>
          <h2 className="text-2xl font-semibold">Mentorship</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {plans.map(([title, text, price]) => (
              <div key={title} className="rounded-lg border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-medium">{title}</h3>
                <p className="mt-2 text-slate-600">{text}</p>
                <p className="mt-4 text-2xl font-semibold">{price}</p>
                <a href={chat} className={`${button} mt-6`}>Ask about this</a>
              </div>
            ))}
          </div>
        </section>

        <section className={`${wrap} py-16`}>
          <h2 className="text-2xl font-semibold">Common questions</h2>
          <div className="mt-8 space-y-3">
            {faqs.map(([q, a]) => (
              <details key={q} className="rounded-lg bg-white p-5 shadow-sm">
                <summary className="cursor-pointer font-medium">{q}</summary>
                <p className="mt-3 text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className={`${wrap} mb-16 rounded-2xl bg-slate-900 py-12 text-center text-white`}>
          <h2 className="text-2xl font-semibold">Have a question first?</h2>
          <p className="mt-3 text-slate-300">
            Send an email to{" "}
            <a className="text-emerald-300 underline" href={`mailto:${mentor.email}`}>{mentor.email}</a>.
          </p>
          <a href={chat} className={`${button} mt-6`}>Chat on WhatsApp</a>
        </section>
      </main>

      <footer className={`${wrap} border-t border-slate-200 py-8 text-sm text-slate-500`}>
        <p className="max-w-2xl">
          Risk warning: forex trading carries a high risk of loss and is not suitable for everyone.
          This site offers education, not financial advice, and no profits are guaranteed.
        </p>
        <p className="mt-3">© {new Date().getFullYear()} {mentor.name}</p>
      </footer>
    </div>
  );
}