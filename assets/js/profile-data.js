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
    "Builds web platforms, distributed backends, and healthcare integrations: **Go, Laravel, Angular, and TypeScript**. " +
    "Currently architecting a **12+ microservice** next-gen **SIMRS** backend with **gRPC, API Gateway, caching, and message brokers**, and bridging **BPJS, E-Klaim, and SATUSEHAT**.",
  contact: {
    email: "ramadoiranedar@gmail.com",
    phone: "+62 822-6535-9419",
    linkedin: "https://www.linkedin.com/in/h4h4h4",                                   // add a URL to show a LinkedIn button
    site: "https://ramadoiranedar.github.io",
    resume: "CV_Raden_Ario_Damar_2026.pdf"
  },
  metrics: [
    { value: "6",     unit: "yrs", label: "Production experience, 2020 to now" },
    { value: "12+",   unit: "",    label: "Go microservices in SIMRS New Version" },
    { value: "3",     unit: "",    label: "Health integrations: BPJS, E-Klaim, SATUSEHAT" },
    { value: "100K+", unit: "",    label: "Agents under desktop management" }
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
        "Lead module development for a web-based **hospital information system (SIMRS)** across **Angular** (TypeScript) and **Laravel** (PHP), from technical planning through **code review**.",
        "Build **Golang** bridging services integrating the platform with **BPJS**, **E-Klaim**, and **SATUSEHAT**.",
        "Architect and build the **SIMRS New Version** backend in **Go** with **12+ microservices** behind an **API Gateway**, exposing **gRPC** and **REST APIs**.",
        "Design for **high-traffic** workloads with **Dockerization**, **caching**, **message brokers**, and **self-healing orchestration**."
      ],
      stack: "Go · gRPC · REST · API Gateway · Docker · Caching · Message Broker · Angular · Laravel"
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
      title: "SIMRS New Version & health bridging",
      kicker: "Lintasarta · 2023 — now",
      problem: "Hospital operations scaling from an Angular + Laravel platform into a high-traffic, 12+ microservice Go backend bridged to BPJS, E-Klaim, and SATUSEHAT.",
      stack: "Go · gRPC · REST · API Gateway · Docker · Caching · Message Broker · Angular · Laravel",
      impact: [{ v: "12+", l: "Go microservices" }, { v: "3", l: "health bridges" }],
      // verify: diagram and trade-offs are drafted from the stack on the CV.
      diagram:
"  Clients / Angular SPA\n" +
"        │  HTTPS / REST\n" +
"        ▼\n" +
"  API Gateway\n" +
"        │  gRPC · REST\n" +
"   ┌────┴──────────────────────┐\n" +
"   ▼                           ▼\n" +
"  12+ Go Microservices      Health Bridging (Go)\n" +
"  (SIMRS New Version)        ├──▶ BPJS\n" +
"   │  Docker · Self-healing  ├──▶ E-Klaim\n" +
"   ├──▶ Caching              └──▶ SATUSEHAT\n" +
"   └──▶ Message Broker",
      tradeoffs: [
        "**API Gateway with gRPC internally and REST at the edge.** External clients and the Angular frontend consume REST while 12+ Go microservices communicate over typed, low-latency gRPC. Cost: maintaining proto contracts across services.",
        "**Caching and message broker for high-traffic orchestration.** Hot reads bypass primary databases and asynchronous domain events decouple service spikes. Cost: eventual consistency, retries, and idempotency.",
        "**Dockerized self-healing & isolated national health bridges.** Orchestrated containers recover automatically under load, while dedicated Go adapters keep BPJS, E-Klaim, and SATUSEHAT contract changes out of core SIMRS services."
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
    { group: "Languages & runtimes",   items: ["Go", "JavaScript", "TypeScript", "PHP", "VBScript", "VB.NET", "Shell", "HTML", "CSS"], primary: ["Go", "JavaScript", "TypeScript"] },
    { group: "Frameworks & libraries", items: ["Angular", "React", "jQuery", "Laravel", "CodeIgniter", "Echo", "Gin"], primary: ["Angular"] },
    { group: "APIs & architecture",    items: ["REST", "gRPC", "API Gateway", "Microservices", "Message Broker", "Caching", "High-Traffic Orchestration", "Self-Healing", "Agile"], primary: ["gRPC", "Microservices"] },
    { group: "Data & storage",         items: ["PostgreSQL", "MySQL", "SQL Server", "Redis", "Elasticsearch"], primary: [] },
    { group: "Tooling & platforms",    items: ["Git", "Docker", "Postman", "Swagger", "Linux", "macOS", "Windows"], primary: ["Docker"] }
  ],
  education: { years: "2017 — 2021", school: "Bina Insani University", degree: "Bachelor of Informatics Engineering", gpa: "GPA 3.41" },
  updated: "Nov 2026"
};

