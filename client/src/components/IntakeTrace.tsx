import { useState } from "react";

// Worked examples of ElmOps message intake. The data is made up and nothing here calls a model;
// the checks mirror what the real service does with a response.
interface Example {
  tab: string;
  message: string;
  output: string;
  checks: { ok: boolean; text: string }[];
  result: string;
  detail: string;
}

const examples: Example[] = [
  {
    tab: "A repair",
    message: "The upstairs heat pump is making a rattling sound. Could you take a look?",
    output: `{ "jobs": [{
  "title": "Check rattling heat pump",
  "serviceId": null,
  "propertyId": "18-willow-lane",
  "isEmergency": false
}] }`,
    checks: [
      { ok: true, text: "Points to a new message from this client" },
      { ok: true, text: "Property is on file" },
    ],
    result: "Request sent to the provider",
    detail: "Nothing is scheduled until they confirm.",
  },
  {
    tab: "A thank-you",
    message: "Thanks for coming by today, the kitchen looks great!",
    output: `{ "jobs": [] }`,
    checks: [{ ok: true, text: "No work requested, which is a valid answer" }],
    result: "No request created",
    detail: "The message stays in the client’s thread.",
  },
  {
    tab: "A model mistake",
    message: "Can someone clean the gutters before the 10th?",
    output: `{ "jobs": [{
  "title": "Gutter cleaning",
  "serviceId": "gutters-deluxe",
  "propertyId": "18-willow-lane",
  "completeBy": "2027-01-10"
}] }`,
    checks: [
      { ok: true, text: "Property is on file" },
      { ok: false, text: "No service called “gutters-deluxe”, so it’s dropped" },
    ],
    result: "Request sent without the made-up service",
    detail: "The provider still sees the job and the client’s own words.",
  },
];

export function IntakeTrace() {
  const [active, setActive] = useState(0);
  const ex = examples[active];

  return (
    <figure className="card overflow-hidden">
      <figcaption className="border-b border-ink-700 px-5 pb-4 pt-5 sm:px-6">
        <p className="font-semibold text-ink-50">How ElmOps turns a text into a job</p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Choose an example message">
          {examples.map((e, i) => (
            <button
              key={e.tab}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              className={`focus-ring rounded-md border px-3 py-1.5 text-sm transition-colors ${
                i === active
                  ? "border-accent-500 bg-accent-500 text-ink-950"
                  : "border-ink-600 text-ink-200 hover:border-ink-400"
              }`}
            >
              {e.tab}
            </button>
          ))}
        </div>
      </figcaption>

      <div className="space-y-5 px-5 py-5 sm:px-6 lg:min-h-[31.5rem]" aria-live="polite">
        <div>
          <p className="trace-label">Client texts</p>
          <p className="mt-2 w-fit max-w-[34ch] rounded-2xl rounded-bl-sm bg-ink-800 px-4 py-2.5 text-ink-50">{ex.message}</p>
        </div>
        <div>
          <p className="trace-label">Claude returns</p>
          <pre className="mt-2 overflow-x-auto border-l-2 border-accent-500 pl-4 font-mono text-[13px] leading-relaxed text-ink-100">{ex.output}</pre>
        </div>
        <div>
          <p className="trace-label">Code checks it</p>
          <ul className="mt-2 space-y-1.5 text-[15px]">
            {ex.checks.map((c) => (
              <li key={c.text} className="flex gap-2.5 text-ink-200">
                <svg className={`mt-1 h-4 w-4 shrink-0 ${c.ok ? "text-ok-400" : "text-danger-400"}`} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={c.ok ? "Passed" : "Rejected"}>
                  <path d={c.ok ? "M3 8.5l3.5 3.5L13 4.5" : "M4 4l8 8M12 4l-8 8"} />
                </svg>
                <span>{c.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="trace-label">Result</p>
          <p className="mt-1.5 font-semibold text-ink-50">{ex.result}</p>
          <p className="text-[15px] text-ink-300">{ex.detail}</p>
        </div>
      </div>
      <p className="border-t border-ink-700 px-5 py-3 text-[13px] text-ink-400 sm:px-6">Made-up examples with shortened output.</p>
    </figure>
  );
}
