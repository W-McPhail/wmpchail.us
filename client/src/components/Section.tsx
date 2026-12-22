import type { ReactNode } from "react";

interface Props {
  id: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}

export function Section({ id, title, intro, children }: Props) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-ink-700 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <h2 className="display max-w-3xl text-3xl text-ink-50 sm:text-[2.75rem]">{title}</h2>
        {intro && <div className="mt-4 max-w-[65ch] text-lg leading-relaxed text-ink-300">{intro}</div>}
        <div className="mt-10 sm:mt-12">{children}</div>
      </div>
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-ink-700 bg-ink-800/70 px-2 py-0.5 font-mono text-[11px] text-ink-300">
      {children}
    </span>
  );
}
