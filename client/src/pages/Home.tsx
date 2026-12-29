import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import documentShot from "../assets/elmops-document.webp";
import { useContact } from "../components/ContactContext";
import { IntakeTrace } from "../components/IntakeTrace";
import { Section } from "../components/Section";
import { api, formatDate, type PostSummary } from "../lib/api";
import { approach, elmops, interests, profile, research, resumes, roles, skills } from "../data/resume";

export default function Home() {
  const { open } = useContact();
  const [posts, setPosts] = useState<PostSummary[]>([]);

  useEffect(() => {
    document.title = `${profile.name}, ${profile.title}`;
    api.posts.list().then((p) => setPosts(p.slice(0, 3))).catch(() => {});
  }, []);

  return (
    <>
      <section className="mx-auto grid max-w-6xl items-start gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="lg:pt-6">
          <h1 className="display text-[2.75rem] text-ink-50 sm:text-6xl lg:text-[4.25rem]">I put AI to work inside real businesses.</h1>
          <p className="mt-7 max-w-[56ch] text-lg leading-relaxed text-ink-200 sm:text-xl sm:leading-relaxed">
            I’m Willow McPhail, an AI engineer and builder in New York. I work directly with the people who’ll use the
            software, then design it, ship it, and keep it running.
          </p>
          <p className="mt-4 max-w-[56ch] text-pretty text-lg leading-relaxed text-ink-300">
            I’m looking for AI engineering and forward deployed engineering roles.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button onClick={open} className="btn-primary">Contact me</button>
            <a href={resumes.ai} target="_blank" rel="noreferrer" className="btn-ghost">Résumé (PDF)</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost">GitHub</a>
          </div>
        </div>
        <IntakeTrace />
      </section>

      <Section
        id="work"
        title="ElmOps: booking software that reads the messages and the paperwork"
        intro={
          <p>
            I founded, built and launched ElmOps, a platform for home services businesses. Its design partner,{" "}
            <a href={elmops.customer} target="_blank" rel="noreferrer" className="link">Bela’s Home Maintenance</a>, runs
            its bookings, messages and documents on it.
          </p>
        }
      >
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <dl className="flex flex-wrap gap-x-12 gap-y-6">
            {elmops.facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse">
                <dt className="text-ink-300">{f.label}</dt>
                <dd className="display text-4xl text-ink-50">{f.value}</dd>
              </div>
            ))}
          </dl>
          <a href={elmops.demo} target="_blank" rel="noreferrer" className="btn-primary">Try the live demo</a>
        </div>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <figure>
            <img
              src={documentShot}
              width={1403}
              height={1205}
              alt="ElmOps after reading a sample heat pump invoice. It recorded a $385 cost and suggested replacing the air filter every 3 months, each with the quoted line from the invoice."
              className="w-full rounded-lg border border-ink-700"
            />
            <figcaption className="mt-3 text-sm text-ink-400">A sample invoice in the public demo. The source lines are highlighted.</figcaption>
          </figure>
          <div>
            <h3 className="text-2xl font-semibold tracking-tight text-ink-50">Every extracted fact shows its source</h3>
            <p className="mt-4 leading-relaxed text-ink-200">
              Clients upload PDFs and photos. Claude pulls out maintenance schedules, costs and vendor contacts. Each
              finding has to <mark className="rounded-sm bg-mark-300 px-1 text-ink-50">quote the line it came from</mark>,
              and anything without a quote is thrown away.
            </p>
            <p className="mt-4 leading-relaxed text-ink-200">
              Clients review what was found before a reminder goes on their schedule. Failed reads are retried.
            </p>
            <p className="mt-4 leading-relaxed text-ink-200">
              I rebuilt the reader as an open-source project,{" "}
              <a href={elmops.readerRepo} target="_blank" rel="noreferrer" className="link">cite-or-drop</a>. It goes
              further: code looks for each quote in the document and drops the fact if it isn’t there.
            </p>

            <h3 className="mt-10 text-2xl font-semibold tracking-tight text-ink-50">The day every document failed</h3>
            <p className="mt-4 leading-relaxed text-ink-200">
              Adding vendor contacts pushed the output schema to 17 nullable fields. The API’s limit was 16, so it
              rejected every read. I removed the duplicated fields, which brought it down to 13, and added a test that
              counts them.
            </p>
          </div>
        </div>

        <h3 className="mt-16 text-2xl font-semibold tracking-tight text-ink-50">When the provider can’t pick up</h3>
        <p className="mt-4 max-w-[65ch] leading-relaxed text-ink-200">
          Calls to the business ring the provider’s cell first. If they don’t answer, ElevenLabs picks up and transcribes
          the call, and Claude works out whether there’s a job to schedule.
        </p>

        <h3 className="mt-16 text-2xl font-semibold tracking-tight text-ink-50">The platform underneath</h3>
        <p className="mt-3 text-ink-300">TypeScript, React, Node.js and PostgreSQL.</p>
        <dl className="mt-6 grid gap-x-14 sm:grid-cols-2">
          {elmops.platform.map((p) => (
            <div key={p.head} className="border-t border-ink-700 py-5">
              <dt className="font-semibold text-ink-50">{p.head}</dt>
              <dd className="mt-1.5 leading-relaxed text-ink-300">{p.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="approach" title="How I work with a customer">
        <div className="grid gap-10 md:grid-cols-3 md:gap-12">
          {approach.map((a) => (
            <div key={a.head}>
              <h3 className="text-xl font-semibold leading-snug tracking-tight text-ink-50">{a.head}</h3>
              <p className="mt-3 leading-relaxed text-ink-300">{a.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="background" title="Background">
        <div className="grid gap-14 lg:grid-cols-2">
          <ol>
            {roles.map((r) => (
              <li key={r.role} className="border-t border-ink-700 py-5">
                <h3 className="text-lg font-semibold text-ink-50">{r.role}</h3>
                <p className="flex flex-wrap justify-between gap-x-4 text-ink-300">
                  <span>{r.org}</span>
                  <span className="tabular-nums">{r.period}</span>
                </p>
                <p className="mt-2 leading-relaxed text-ink-300">{r.body}</p>
              </li>
            ))}
          </ol>
          <dl>
            {skills.map((s) => (
              <div key={s.group} className="grid gap-x-6 gap-y-1 border-t border-ink-700 py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="font-semibold text-ink-50">{s.group}</dt>
                <dd className="text-ink-300">{s.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <section id="side" className="scroll-mt-16 border-t border-ink-700 bg-ink-800/60 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-2xl font-semibold tracking-tight text-ink-50">On the side: trading research</h2>
          <p className="mt-3 max-w-[65ch] leading-relaxed text-ink-300">
            I research and trade Nasdaq-100 and crypto futures in my own time. It’s where I learned to test on held-out
            data and to find out why a good-looking result fails.
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {research.map((r) => (
              <div key={r.head}>
                <h3 className="font-semibold text-ink-50">{r.head}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-300">{r.body}</p>
              </div>
            ))}
          </div>
          {posts.length > 0 && (
            <div className="mt-10">
              <h3 className="font-semibold text-ink-50">Recent notes</h3>
              <ul className="mt-2 space-y-1.5">
                {posts.map((p) => (
                  <li key={p.id} className="flex flex-wrap gap-x-3">
                    <Link to={`/blog/${p.slug}`} className="link">{p.title}</Link>
                    <span className="text-ink-400">{formatDate(p.publishedAt)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="mt-10 text-ink-300">Away from the screen: {interests}.</p>
        </div>
      </section>

      <section className="bg-accent-500 text-ink-950">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:flex-row lg:items-center">
          <div>
            <h2 className="display text-3xl sm:text-[2.75rem]">Have a problem AI should be solving?</h2>
            <p className="mt-3 max-w-[56ch] text-lg text-ink-950/90">Tell me about the role or the problem. I’ll reply by email.</p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <button onClick={open} className="btn-onaccent bg-ink-950 text-accent-500 hover:bg-ink-800">Contact me</button>
            <a href={resumes.ai} target="_blank" rel="noreferrer" className="btn-onaccent border border-ink-950/60 hover:border-ink-950">AI résumé</a>
            <a href={resumes.fullStack} target="_blank" rel="noreferrer" className="btn-onaccent border border-ink-950/60 hover:border-ink-950">Full-stack résumé</a>
          </div>
        </div>
      </section>
    </>
  );
}
