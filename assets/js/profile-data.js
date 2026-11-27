/* ==========================================================================
   All CV content lives here. Edit this object; the page renders from it.
   Anything marked "verify" is written from the stack and scope on the CV and
   should be corrected to match what you actually built.
   ========================================================================== */
export const PROFILE_DATA = {
  name: "Raden Ario Damar",
  title: "Senior Software Engineer",
  focus: "Web Platforms & Systems Integration",
  location: "Yogyakarta, Indonesia",
  timezone: "WIB (UTC+7)",
  status: "Senior Developer at Lintasarta",
  summary:
    "Builds web platforms and the integrations behind them: **Angular and TypeScript** on the front, **Laravel and Go** services behind. " +
    "Currently connects a hospital information system to **BPJS and SATUSEHAT**; before that, automated desktop management for **100,000+ agents**.",
  contact: {
    email: "ramadoiranedar@gmail.com",
    phone: "+62 822-6535-9419",
    linkedin: "https://www.linkedin.com/in/h4h4h4",                                   // add a URL to show a LinkedIn button
    site: "https://ramadoiranedar.github.io",
    resume: "CV_Raden_Ario_Damar_2026.pdf"
  },
  metrics: [
    { value: "6",     unit: "yrs", label: "Production experience, 2020 to now" },
    { value: "100K+", unit: "",    label: "Agents under desktop management" },
    { value: "2",     unit: "",    label: "National health APIs integrated: BPJS, SATUSEHAT" },
    { value: "6+",    unit: "",    label: "Client projects delivered at Refactory.id" }
  ],
  filters: [
    { id: "all",     label: "All" },
    { id: "backend", label: "Backend & Systems" },
    { id: "arch",    label: "Architecture & Leadership" }
  ],
  experience: [
    {
      years: "2024 — Now", role: "Senior Developer", company: "Lintasarta",
      tags: ["backend", "arch"],
      points: [
        "Lead module development for a web-based **hospital information system**, from technical planning through **code review**.",
        "Build the **Angular** (JavaScript / TypeScript) frontend and the **Laravel** (PHP) backend.",
        "Write **Golang** services that integrate the platform with **BPJS** and **SATUSEHAT**."
      ],
      stack: "Angular · TypeScript · Laravel · Go"
    },
    {
      years: "2023 — 2024", role: "Developer", company: "Lintasarta",
      tags: ["backend"],
      points: [
        "Built the **Laravel** backend and **Angular** frontend of the hospital information system.",
        "Shipped features in an **Agile** team."
      ],
      stack: "Angular · Laravel · PHP"
    },
    {
      years: "2022 — 2023", role: "Software Engineer", company: "PT. BixBox Teknologi Perkasa (Refactory.id)",
      tags: ["backend"],
      points: [
        "Worked on a **ticketing system** and collaborated across teams on client projects, using Agile.",
        "Developed websites, **microservices** and **REST APIs** in **PHP, Golang and JavaScript**.",
        "Clients included **Lionparcel, Biofarma, TitipAja, Kurirmoo, Hanoman and AINO**."
      ],
      stack: "PHP · Go · JavaScript · REST"
    },
    {
      years: "2020 — 2022", role: "IT Staff", company: "PT. Aldimana Solusi Teknologi",
      tags: ["backend"],
      points: [
        "Managed a desktop management system covering **100,000+ agents**.",
        "Automated desktop tasks with **VBScript, Shell Script and VB.NET**.",
        "Built and maintained internal websites."
      ],
      stack: "VBScript · Shell · VB.NET"
    }
  ],
  cases: [
    {
      id: "his",
      title: "Hospital information system",
      kicker: "Lintasarta · 2023 — now",
      problem: "Clinical and administrative workflows in one web app, with eligibility and national-record data coming from BPJS and SATUSEHAT.",
      stack: "Angular · TypeScript · Laravel (PHP) · Go",
      impact: [{ v: "2", l: "national APIs" }, { v: "1", l: "Go integration layer" }],
      // verify: diagram and trade-offs are drafted from the stack on the CV.
      diagram:
"  Browser\n" +
"  Angular SPA (TypeScript)\n" +
"        │  HTTPS / REST\n" +
"        ▼\n" +
"  Laravel API\n" +
"  auth · domain logic · database\n" +
"        │  internal API\n" +
"        ▼\n" +
"  Go integration service\n" +
"        ├──────▶  BPJS\n" +
"        └──────▶  SATUSEHAT",
      tradeoffs: [
        "**Integrations live in a separate Go service.** BPJS and SATUSEHAT contract changes stay out of the core app. Cost: one more deployable and an internal API to version.",
        "**SPA and API are split.** Frontend and backend ship independently. Cost: validation rules exist on both sides; the server stays the source of truth.",
        "**Senior owner reviews every module.** Slower merges, fewer regressions in clinical flows."
      ],
      links: []
    },
    {
      id: "ticketing",
      title: "Ticketing platform for multiple clients",
      kicker: "Refactory.id · 2022 — 2023",
      problem: "A ticketing system and supporting sites delivered across several client projects with different teams and different domains.",
      stack: "PHP · Go · JavaScript · REST",
      impact: [{ v: "6+", l: "clients" }, { v: "3", l: "languages" }],
      // verify: diagram and trade-offs are drafted from the scope on the CV.
      diagram:
"  Client websites / apps\n" +
"        │  REST\n" +
"        ▼\n" +
"  API layer\n" +
"        │\n" +
"   ┌────┴────────┐\n" +
"   ▼             ▼\n" +
"  PHP services   Go services\n" +
"  (ticketing)    (microservices)",
      tradeoffs: [
        "**Microservices per domain.** Teams change one service without touching the rest. Cost: more moving parts per client.",
        "**Mixed PHP and Go.** Go where throughput or concurrency matters, PHP where delivery speed does. Cost: two toolchains to maintain.",
        "**REST as the contract between teams.** Easy to document and test with Postman and Swagger; chattier than gRPC."
      ],
      links: []
    },
    {
      id: "desktop",
      title: "Desktop management at fleet scale",
      kicker: "Aldimana · 2020 — 2022",
      problem: "A desktop management system spanning 100,000+ agents, where repetitive tasks had to run without manual work on each machine.",
      stack: "VBScript · Shell Script · VB.NET",
      impact: [{ v: "100K+", l: "agents" }, { v: "3", l: "automation stacks" }],
      // verify: diagram and trade-offs are drafted from the scope on the CV.
      diagram:
"  Management console\n" +
"        │  tasks / policy\n" +
"        ▼\n" +
"  Automation scripts\n" +
"  VBScript · Shell · VB.NET\n" +
"        │  run on agent\n" +
"        ▼\n" +
"  Agents on 100K+ desktops",
      tradeoffs: [
        "**Scripts instead of a compiled agent.** Quick to change across Windows and Linux hosts. Cost: harder to unit-test, so rollout discipline carries more weight.",
        "**Automation over per-machine fixes.** One change reaches the whole fleet; a bad change does too.",
        "**Internal websites on the same data.** Support staff read fleet state without touching the console."
      ],
      links: []
    }
  ],
  stack: [
    { group: "Languages & runtimes",   items: ["JavaScript", "TypeScript", "Go", "PHP", "VBScript", "VB.NET", "Shell", "HTML", "CSS"], primary: ["JavaScript", "TypeScript"] },
    { group: "Frameworks & libraries", items: ["Angular", "React", "jQuery", "Laravel", "CodeIgniter", "Echo", "Gin"], primary: ["Angular"] },
    { group: "APIs & architecture",    items: ["REST", "gRPC", "Microservices", "Agile"], primary: [] },
    { group: "Data & storage",         items: ["PostgreSQL", "MySQL", "SQL Server", "Redis", "Elasticsearch"], primary: [] },
    { group: "Tooling & platforms",    items: ["Git", "Docker", "Postman", "Swagger", "Linux", "macOS", "Windows"], primary: [] }
  ],
  education: { years: "2017 — 2021", school: "Bina Insani University", degree: "Bachelor of Informatics Engineering", gpa: "GPA 3.41" },
  updated: "Nov 2026"
};

