import { useState } from "react";
import { profile, resumes } from "../data/resume";
import { Section } from "./Section";

// Annualized from daily returns after modeled costs. The last year ends November 13.
const strategies = [
  { label: "Late-session momentum", years: [-1.90, 2.93, 2.36, 3.59, 4.14, 1.41, 2.24, 1.88] },
  { label: "Morning reversal", years: [1.47, 3.45, 4.21, 5.35, 2.96, 2.52, 2.05, -1.90] },
];

export function FuturesChart() {
  const [selected, setSelected] = useState(7);
  return (
    <figure className="card min-w-0 p-5 sm:p-7">
      <figcaption>
        <p className="eyebrow">Nasdaq-100 futures · Backtest</p>
        <p className="mt-2 font-display text-2xl font-medium tracking-tight text-ink-50">Which signals held up in 2026?</p>
        <p className="mt-1 text-sm text-ink-400">Annualized Sharpe ratio after modeled costs</p>
      </figcaption>
      <div className="mt-6 flex">
        <div aria-hidden className="relative h-48 w-6 font-mono text-xs text-ink-400">
          {[6, 4, 2, 0, -2].map(n => (
            <span key={n} className="absolute -translate-y-1/2" style={{ top: (6 - n) * 12.5 + "%" }}>{n}</span>
          ))}
        </div>
        <div className="relative flex flex-1" role="group" aria-label="Select a year to compare strategies">
          <div aria-hidden className="absolute inset-x-0 h-48">
            {[0, 25, 50, 75, 100].map(top => (
              <div key={top} style={{ top: top + "%" }} className={`absolute inset-x-0 border-t ${top === 75 ? "border-ink-400" : "border-ink-700"}`} />
            ))}
          </div>
          {strategies[0].years.map((_, i) => (
            <button key={i} type="button" aria-pressed={selected === i} aria-label={String(2019 + i)}
              onClick={() => setSelected(i)}
              className="focus-ring relative flex-1 rounded-sm pb-1 text-ink-400 hover:bg-ink-800/50 aria-pressed:bg-accent-500/10 aria-pressed:text-accent-500">
              <span className="relative block h-48">
                {strategies.map(({ label, years }, j) => (
                  <span key={label} className={`absolute w-[28%] rounded-[2px] ${j ? "left-[53%] bg-[#7888ae]" : "right-[53%] bg-accent-500"}`}
                    style={{ top: 75 - Math.max(0, years[i]) * 12.5 + "%", height: Math.abs(years[i]) * 12.5 + "%" }} />
                ))}
              </span>
              <span className="mt-3 block font-mono text-xs">’{19 + i}</span>
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" className="mt-5 border-t border-ink-700 pt-4">
        <p className="mb-2 text-sm text-ink-400">{2019 + selected}{selected === 7 && " through Nov 13"} · Select a year to compare</p>
        {strategies.map(({ label, years }, j) => (
          <div key={label} className="flex items-center gap-2 py-1 text-sm sm:text-base">
            <span className={`size-3 ${j ? "bg-[#7888ae]" : "bg-accent-500"}`} />
            {label}
            <strong className="ml-auto font-mono font-medium">{years[selected].toFixed(2).replace("-", "−")}</strong>
          </div>
        ))}
      </div>
    </figure>
  );
}

export function Research() {
  return (
    <Section id="research" title="Quantitative research" intro={
      <p>I test trading ideas in Python. Two questions guide the work. Does the signal survive trading costs? How often would I find something this good by chance?</p>
    }>
      <div className="grid gap-10 leading-relaxed text-ink-300 lg:grid-cols-2 lg:gap-16">
        <article id="side" className="scroll-mt-20 space-y-4">
          <h3 className="text-2xl font-semibold tracking-tight text-ink-50">The morning trade I dropped</h3>
          <p>A morning reversal in Nasdaq-100 futures looked profitable in every year from 2019 through 2025. Its Sharpe ratio across those years was 2.94. In the 2026 test it fell to −1.90. I dropped it.</p>
          <p>Two late-session momentum signals held up better. One tracks the day’s move, the other the price response to closing-auction imbalance announcements. I set the rules on 2019–23 data and checked them on 2024–25.</p>
          <p>In the 2026 backtest through November 13, the two signals together had a <strong className="text-ink-50">1.88 Sharpe ratio after costs across 242 simulated trades</strong>. I haven’t traded this strategy live.</p>
          <details>
            <summary className="focus-ring cursor-pointer font-medium text-accent-400">Data checks and uncertainty</summary>
            <p className="mt-3">I found and fixed a one-hour timestamp error affecting about 20 days a year in the five-second data, then reran the tests. My simulation bot reproduced the 2026 trades in replay.</p>
            <p className="mt-3">Resampling 2024–26 returns in ten-day blocks gave a 90% range of 0.8 to 2.9 for the combined Sharpe ratio. That range leaves out the possibility that the effect disappears.</p>
          </details>
        </article>
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold tracking-tight text-ink-50">What’s the best of 19 signals worth?</h3>
          <p>I tested momentum and mean reversion across 20 cryptocurrencies. The best of 19 signals had a net Sharpe ratio of 0.89.</p>
          <p>I removed each signal’s average return and resampled blocks of days across all 19 signals together, preserving their correlations. <strong className="text-ink-50">In 60% of those trials, the best signal matched or beat 0.89</strong> just by chance.</p>
          <p>My momentum portfolio’s net Sharpe fell from 0.69 in sample to −0.39 in walk-forward tests. One strong early period and choosing signals with hindsight explained the gap.</p>
          <p>Of 190 coin pairs, eight passed a cointegration test at the 5% level. I’d expect 9.5 by chance. None passed after correcting for multiple tests.</p>
          <a className="link inline-block" href={profile.github + "/crypto-stat-arb-research"}>Read the Python notebook on GitHub</a>
          <h3 className="pt-5 text-xl font-semibold tracking-tight text-ink-50">C++20 backtesting engine</h3>
          <p>I built an event-driven simulator with commissions and slippage. Tests check that strategies can’t see future prices and that cash and holdings reconcile to account equity.</p>
          <a className="link inline-block" href={profile.github + "/cpp_backtest"}>View the engine and tests on GitHub</a>
        </div>
      </div>
      <a href={resumes.quant} className="btn-ghost mt-10">Quantitative research résumé (PDF)</a>
    </Section>
  );
}
