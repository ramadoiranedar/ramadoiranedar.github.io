/* ==========================================================================
   All CV content lives here. Edit this object; the page renders from it.
   ========================================================================== */
export const PROFILE_DATA = {
  name: "Raden Ario Damar",
  title: "Senior Software Engineer",
  focus: "Web platforms, distributed Go backends, and national healthcare integrations.",
  location: "Yogyakarta, Indonesia (UTC+7)",
  status: "Senior Developer, Lintasarta",
  summary:
    "Builds web platforms, distributed backends, and healthcare integrations with **Go, Laravel, Angular, and TypeScript**. " +
    "Currently architecting a **12+ microservice SIMRS** backend behind an **API Gateway** with **gRPC, caching, message brokers, and high-traffic API orchestration**, " +
    "bridging **BPJS, E-Klaim, and SATUSEHAT** for **23+ clinic and hospital clients across Indonesia**.",
  contact: {
    email: "ramadoiranedar@gmail.com",
    phone: "+62 822-6535-9419",
    linkedin: "https://www.linkedin.com/in/h4h4h4",
    linkedinHandle: "linkedin.com/in/h4h4h4",
    site: "https://ramadoiranedar.github.io",
    resume: "CV_Raden_Ario_Damar_2026.pdf"
  },
  specs: [
    { label: "Practice",     value: "2020 — Present · 6 years in production" },
    { label: "Architecture", value: "12+ Go microservices · SIMRS New Version" },
    { label: "Healthcare",   value: "23+ clinics & hospitals · BPJS, E-Klaim, SATUSEHAT" },
    { label: "Fleet Scale",  value: "100,000+ managed desktop agents" }
  ],
  filters: [
    { id: "all",     label: "All" },
    { id: "backend", label: "Backend & Systems" },
    { id: "arch",    label: "Architecture & Leadership" }
  ],
  experience: [
    {
      years: "2024 — Now",
      role: "Senior Developer",
      company: "Lintasarta",
      tags: ["backend", "arch"],
      points: [
        "Lead module development for a web-based **hospital information system (SIMRS)** serving **23+ clinic and hospital clients across Indonesia** across **Angular** (TypeScript) and **Laravel** (PHP), overseeing technical planning, **ticketing-system workflows**, **source code management**, **version control**, and **code review**.",
        "Build **Golang** bridging services integrating the platform with **BPJS**, **E-Klaim**, and **SATUSEHAT**.",
        "Architect and build the **SIMRS New Version** backend in **Go** with **12+ microservices** behind an **API Gateway**, exposing **gRPC** and **REST APIs**.",
        "Design **high-traffic API orchestration** and resilient workloads with **Dockerization**, **caching**, **message brokers**, and **self-healing** recovery."
      ],
      stack: "Go · gRPC · REST · API Gateway · High-Traffic API Orchestration · Docker · Caching · Message Broker · Angular · Laravel"
    },
    {
      years: "2023 — 2024",
      role: "Developer",
      company: "Lintasarta",
      tags: ["backend"],
      points: [
        "Built the **Laravel** backend and **Angular** frontend of the hospital information system.",
        "Shipped clinical and administrative features in an **Agile** team through structured **ticketing workflows**."
      ],
      stack: "Angular · Laravel · PHP"
    },
    {
      years: "2022 — 2023",
      role: "Software Engineer",
      company: "PT. BixBox Teknologi Perkasa (Refactory.id)",
      tags: ["backend"],
      points: [
        "Collaborated across teams on multi-client projects using **Agile** and **ticketing-system** workflows.",
        "Developed websites, **microservices**, and **REST APIs** in **PHP, Golang, and JavaScript**.",
        "Clients included **Lionparcel, Biofarma, TitipAja, Kurirmoo, Hanoman, and AINO**."
      ],
      stack: "PHP · Go · JavaScript · REST"
    },
    {
      years: "2020 — 2022",
      role: "IT Staff",
      company: "PT. Aldimana Solusi Teknologi",
      tags: ["backend"],
      points: [
        "Managed a desktop management system covering **100,000+ agents**.",
        "Automated desktop tasks with **VBScript, Shell Script, and VB.NET**.",
        "Built and maintained internal websites."
      ],
      stack: "VBScript · Shell · VB.NET"
    }
  ],
  cases: [
    {
      id: "his",
      code: "03.1",
      title: "SIMRS New Version & health bridging",
      kicker: "Lintasarta · 2023 — now",
      problem: "Hospital and clinic operations across 23+ healthcare clients in Indonesia, scaling from an Angular + Laravel platform into high-traffic API orchestration across a 12+ microservice Go backend bridged to BPJS, E-Klaim, and SATUSEHAT.",
      stack: "Go · gRPC · REST · API Gateway · High-Traffic API Orchestration · Docker · Caching · Message Broker · Angular · Laravel",
      defaultOpen: true,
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
        "**Caching and message broker for high-traffic API orchestration.** Hot reads bypass primary databases and asynchronous domain events decouple service spikes. Cost: eventual consistency, retries, and idempotency.",
        "**Dockerized self-healing & isolated national health bridges.** Orchestrated containers recover automatically under load, while dedicated Go adapters keep BPJS, E-Klaim, and SATUSEHAT contract changes out of core SIMRS services."
      ]
    },
    {
      id: "multi-client",
      code: "03.2",
      title: "Multi-client web platforms & microservices",
      kicker: "Refactory.id · 2022 — 2023",
      problem: "Websites, REST APIs, and domain microservices delivered across multiple client engagements (Lionparcel, Biofarma, TitipAja, Kurirmoo, Hanoman, AINO) with cross-team delivery managed through ticketing systems.",
      stack: "PHP · Go · JavaScript · REST",
      defaultOpen: false,
      diagram:
"  Client websites & web apps\n" +
"  (JavaScript · PHP)\n" +
"        │  HTTPS / REST\n" +
"        ▼\n" +
"  Shared API contracts\n" +
"  (Postman · Swagger)\n" +
"        │\n" +
"   ┌────┴────────────┐\n" +
"   ▼                 ▼\n" +
"  PHP services      Go microservices\n" +
"  (web backends)    (concurrent APIs)",
      tradeoffs: [
        "**Microservices per domain.** Teams change one service without touching the rest. Cost: more moving parts per client.",
        "**Mixed PHP and Go.** Go where throughput or concurrency matters, PHP where delivery speed does. Cost: two toolchains to maintain.",
        "**REST contracts & ticketing-driven handoffs.** Endpoints documented in Postman and Swagger with tasks tracked via office ticketing systems kept cross-team client delivery aligned."
      ]
    },
    {
      id: "desktop",
      code: "03.3",
      title: "Desktop management at fleet scale",
      kicker: "Aldimana · 2020 — 2022",
      problem: "A desktop management system spanning 100,000+ agents, where repetitive tasks had to run without manual work on each machine.",
      stack: "VBScript · Shell Script · VB.NET",
      defaultOpen: false,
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
      ]
    }
  ],
  stack: [
    { group: "Languages & runtimes",   items: ["Go", "JavaScript", "TypeScript", "PHP", "VBScript", "VB.NET", "Shell", "HTML", "CSS"], primary: ["Go", "JavaScript", "TypeScript"] },
    { group: "Frameworks & libraries", items: ["Angular", "React", "jQuery", "Laravel", "CodeIgniter", "Echo", "Gin"], primary: ["Angular"] },
    { group: "APIs & architecture",    items: ["REST", "gRPC", "API Gateway", "Microservices", "High-Traffic API Orchestration", "Message Broker", "Caching", "Self-Healing", "Agile"], primary: ["gRPC", "Microservices", "High-Traffic API Orchestration"] },
    { group: "Data & storage",         items: ["PostgreSQL", "MySQL", "SQL Server", "Redis", "Elasticsearch"], primary: [] },
    { group: "Tooling & platforms",    items: ["Git", "GitLab", "Docker", "SSH", "VPN", "Postman", "Swagger", "Ticketing System", "Linux", "macOS", "Windows"], primary: ["Docker"] }
  ],
  education: {
    years: "2017 — 2021",
    school: "Bina Insani University",
    degree: "Bachelor of Informatics Engineering",
    gpa: "GPA 3.41"
  },
  updated: "Nov 2026"
};
