export const profile = {
  name: "Willow McPhail",
  title: "Quantitative Researcher & AI Engineer",
  location: "New York, NY",
  email: "mcphailwillow@gmail.com",
  phone: "914-806-1544",
  phoneHref: "tel:+19148061544",
  github: "https://github.com/w-mcphail",
  githubHandle: "w-mcphail",
};

export const resumes = {
  quant: "/Willow-McPhail-Quant-Researcher.pdf",
  ai: "/Willow-McPhail-AI-Engineer.pdf",
  fullStack: "/Willow-McPhail-Full-Stack.pdf",
};

export const elmops = {
  demo: "https://demo.elmops.com",
  customer: "https://belashomemaintenance.com",
  readerRepo: "https://github.com/W-McPhail/cite-or-drop",
  facts: [
    { value: "30", label: "bookings handled" },
    { value: "5", label: "clients served" },
    { value: "~600", label: "automated tests" },
  ],
  platform: [
    {
      head: "Tenant isolation",
      body: "Each business is its own organization. I designed the PostgreSQL schema and scoped every query to the organization.",
    },
    {
      head: "Reliable email and SMS",
      body: "Messages go through a transactional outbox, so a failed send is retried.",
    },
    {
      head: "Accounts and payments",
      body: "Authentication with rate limiting and session revocation, Stripe billing, Twilio messaging and direct-to-storage uploads.",
    },
    {
      head: "Deployment",
      body: "Runs on Render, with tests, type checks and linting in GitHub Actions. When something breaks, I fix it.",
    },
  ],
};

export const approach = [
  {
    head: "Start with how the work gets done today",
    body: "Bela’s Home Maintenance had no system for bookings, messages or documents. ElmOps was built with them as the design partner, and it’s the first one they’ve had.",
  },
  {
    head: "Meet people in the tools they already use",
    body: "Clients can text the business instead of learning an app. The provider gets those texts on their own phone and replies from there.",
  },
  {
    head: "Let the model propose and a person decide",
    body: "Claude can turn a message into a job request. Only the provider can price it, schedule it or say yes.",
  },
];

export const roles = [
  {
    role: "Founder & Software Engineer",
    org: "ElmOps",
    period: "Aug 2026 – Present",
    body: "Multi-tenant booking platform for home services, with Claude-powered message intake and document extraction.",
  },
  {
    role: "Quantitative Researcher & Futures Trader",
    org: "Self-directed",
    period: "May 2024 – Present",
    body: "I trade Nasdaq-100 futures and research intraday signals in Python. I built a WebSocket client to turn live trades into price bars and track cumulative volume delta.",
  },
  {
    role: "B.A. Computer Science",
    org: "Hunter College (CUNY)",
    period: "2019 – 2024",
    body: "Minor in Mathematics.",
  },
];

export const skills = [
  { group: "Research", items: "Backtesting, transaction cost modeling, walk-forward validation, bootstrap resampling" },
  { group: "AI", items: "Claude API, structured outputs, prompt design, prompt caching, output validation" },
  { group: "Languages", items: "TypeScript, Python, SQL; familiar with Java, C++" },
  { group: "Web", items: "React, Node.js, Express, Prisma, Tailwind CSS, REST APIs, WebSockets" },
  { group: "Infrastructure", items: "PostgreSQL, Render, GitHub Actions, Docker, Cloudflare R2, Vitest" },
  { group: "Integrations", items: "ElevenLabs, Stripe, Twilio" },
  { group: "Data and evaluation", items: "pandas, NumPy, SciPy, statsmodels, Jupyter" },
  { group: "Spoken", items: "English, Spanish" },
];

export const interests = "chess, poker, squash and skiing";
