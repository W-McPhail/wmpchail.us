import { useState } from "react";

// A worked example of ElmOps message intake. The data is made up and nothing here calls a model.
// It follows the real service: a run of texts is read together, each request points back to one
// message, and a service the business doesn't offer is removed before the provider sees it.
const HEAT = "bg-mark-300";
const GUTTER = "bg-mark-200";

const jobs = [
  {
    id: "heat-pump",
    title: "Check rattling heat pump",
    mark: HEAT,
    details: "18 Willow Lane, upstairs unit",
    caught: null,
  },
  {
    id: "gutters",
    title: "Clean gutters",
    mark: GUTTER,
    details: "18 Willow Lane, needed by January 10",
    caught: "Claude also picked a “deluxe gutter package”. This business doesn’t offer one, so code removed it.",
  },
];

const RAW = `{ "jobs": [
  { "messageId": "msg_2",
    "title": "Check rattling heat pump",
    "serviceId": null,
    "propertyId": "18-willow-lane",
    "isEmergency": false },
  { "messageId": "msg_3",
    "title": "Clean gutters",
    "serviceId": "gutters-deluxe",
    "propertyId": "18-willow-lane",
    "completeBy": "2027-01-10" }
] }`;

const bubble = "w-fit max-w-[85%] rounded-2xl rounded-bl-md px-4 py-2.5 leading-snug";
const mark = "rounded-sm box-decoration-clone px-0.5 text-ink-50";

export function IntakeTrace() {
  const [scheduled, setScheduled] = useState<string[]>([]);
  const toggle = (id: string) =>
    setScheduled((ids) => (ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]));

  return (
    <div className="card overflow-hidden">
      <div className="bg-ink-800/70 px-5 pb-6 pt-5 sm:px-6">
        <p className="text-sm text-ink-300">Alex, a client, sends three texts</p>
        <div className="mt-3 space-y-1.5">
          <p className={`${bubble} bg-ink-850 text-ink-300`}>Thanks for Tuesday, the kitchen looks great!</p>
          <p className={`${bubble} bg-ink-850 text-ink-100`}>
            The upstairs <mark className={`${mark} ${HEAT}`}>heat pump is rattling</mark> again. Could you take a look?
          </p>
          <p className={`${bubble} bg-ink-850 text-ink-100`}>
            Oh, and can someone <mark className={`${mark} ${GUTTER}`}>clean the gutters before the 10th</mark>?
          </p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-6 sm:px-6">
        <p className="font-display text-2xl font-bold tracking-tight text-ink-50">Claude finds two jobs. You decide.</p>
        <p className="mt-1.5 text-[15px] text-ink-300">You’re the provider here. Nothing is booked until you say so.</p>

        <ul className="mt-4 divide-y divide-ink-700 border-y border-ink-700">
          {jobs.map((job) => {
            const done = scheduled.includes(job.id);
            return (
              <li key={job.id} className="py-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold"><span className={`${mark} ${job.mark}`}>{job.title}</span></p>
                    <p className="mt-1 text-[15px] text-ink-300">{job.details}</p>
                  </div>
                  <button
                    onClick={() => toggle(job.id)}
                    aria-pressed={done}
                    aria-label={`Schedule: ${job.title}`}
                    className={`focus-ring inline-flex w-[7.25rem] shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-[15px] font-medium transition-colors ${
                      done
                        ? "border-ok-400 text-ok-400"
                        : "border-accent-500 bg-accent-500 text-ink-950 hover:bg-accent-600"
                    }`}
                  >
                    {done && (
                      <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 8.5l3.5 3.5L13 4.5" />
                      </svg>
                    )}
                    {done ? "Scheduled" : "Schedule"}
                  </button>
                </div>
                {job.caught && (
                  <p className="mt-3 flex gap-2.5 text-[15px] leading-snug text-ink-200">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-danger-400" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" role="img" aria-label="Mistake caught">
                      <path d="M4 4l8 8M12 4l-8 8" />
                    </svg>
                    <span>{job.caught}</span>
                  </p>
                )}
              </li>
            );
          })}
        </ul>

        <details className="group mt-4">
          <summary className="focus-ring w-fit cursor-pointer rounded-sm text-[15px] font-medium text-accent-400">
            See what Claude returned
          </summary>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-ink-800/70 p-4 font-mono text-[13px] leading-relaxed text-ink-100">{RAW}</pre>
        </details>
        <p className="mt-3 text-[13px] text-ink-400">How ElmOps handles messages, shown with a made-up example.</p>
      </div>
    </div>
  );
}
