import { PROFILE_DATA } from "./profile-data.js?v=20261219j";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const ESCAPE_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};

function esc(value) {
  return String(value).replace(/[&<>"']/g, ch => ESCAPE_MAP[ch]);
}

function fmt(value) {
  return esc(value).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

function renderDossier(data) {
  $$('[data-bind="name"]').forEach(node => {
    node.textContent = data.name;
  });
  $("#role-title").textContent = data.title;

  const contact = data.contact;
  const rows = [
    `<div class="meta-row"><dt>Location</dt><dd>${esc(data.location)}</dd></div>`,
    `<div class="meta-row"><dt>Current</dt><dd>${esc(data.status)}</dd></div>`,
    `<div class="meta-row"><dt>Email</dt><dd class="meta-inline"><a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a><button class="copy-link" type="button" id="copy-email">[copy]</button></dd></div>`
  ];

  if (contact.linkedin) {
    rows.push(
      `<div class="meta-row"><dt>LinkedIn</dt><dd><a href="${esc(contact.linkedin)}" target="_blank" rel="noopener">${esc(contact.linkedinHandle || contact.linkedin)}</a></dd></div>`
    );
  }

  rows.push(
    `<div class="meta-row"><dt>Resume</dt><dd><a href="${esc(contact.resume)}" target="_blank" rel="noopener">PDF (2026)</a></dd></div>`
  );

  $("#dossier-meta").innerHTML = rows.join("");
}

function renderOverview(data) {
  $("#lead-focus").textContent = data.focus;
  $("#summary").innerHTML = fmt(data.summary);
  $("#spec-grid").innerHTML = data.specs
    .map(item => `<div class="spec-item"><dt>${esc(item.label)}</dt><dd>${esc(item.value)}</dd></div>`)
    .join("");
}

function initExperience(experience, filters) {
  $("#roles").innerHTML = experience
    .map(role =>
      `<article class="role" data-tags="${esc(role.tags.join(" "))}">
        <div class="role-aside">${esc(role.years)}</div>
        <div class="role-body">
          <h3>${esc(role.role)}</h3>
          <p class="role-co">${esc(role.company)}</p>
          <ul>${role.points.map(point => `<li>${fmt(point)}</li>`).join("")}</ul>
          <p class="role-stack">${esc(role.stack)}</p>
        </div>
      </article>`
    )
    .join("");

  const filtersEl = $("#filters");
  filtersEl.innerHTML = filters
    .map((f, index) => `<button class="filter-tab" type="button" data-filter="${esc(f.id)}" aria-pressed="${index === 0}">${esc(f.label)}</button>`)
    .join("");

  function applyFilter(id) {
    let shown = 0;
    $$(".role").forEach(el => {
      const visible = id === "all" || el.dataset.tags.split(" ").includes(id);
      el.hidden = !visible;
      if (visible) shown++;
    });
    $$("#filters .filter-tab").forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.filter === id)));
    $("#exp-count").textContent = `${shown} of ${experience.length}`;
  }

  filtersEl.addEventListener("click", ev => {
    const btn = ev.target.closest("[data-filter]");
    if (btn) applyFilter(btn.dataset.filter);
  });

  applyFilter("all");
}

function renderSystems(cases) {
  $("#cases").innerHTML = cases
    .map(item => {
      const kickerParts = item.kicker.split(" · ").map(part => `<span>${esc(part)}</span>`).join("");
      return `<article class="monograph" id="sys-${esc(item.id)}">
        <div class="mono-head">
          <div class="mono-index">
            <strong>${esc(item.code)}</strong>
            ${kickerParts}
          </div>
          <div>
            <h3 class="mono-title">${esc(item.title)}</h3>
            <p class="mono-problem">${esc(item.problem)}</p>
            <p class="mono-stack">${esc(item.stack)}</p>
            <details class="arch-details"${item.defaultOpen ? " open" : ""}>
              <summary>Topology &amp; trade-offs</summary>
              <div class="arch-body">
                <pre class="arch-diagram" aria-label="Architecture diagram">${esc(item.diagram)}</pre>
                <ol class="tradeoffs">${item.tradeoffs.map(t => `<li>${fmt(t)}</li>`).join("")}</ol>
              </div>
            </details>
          </div>
        </div>
      </article>`;
    })
    .join("");
}

function renderStack(stack) {
  $("#matrix").innerHTML = stack
    .map(group =>
      `<div class="ledger-row"><dt>${esc(group.group)}</dt><dd>${group.items
        .map(item => `<span${group.primary.includes(item) ? ' class="em"' : ""}>${esc(item)}</span>`)
        .join("")}</dd></div>`
    )
    .join("");
}

function renderEducationAndFooter(data) {
  const edu = data.education;
  $("#edu").innerHTML =
    `<div class="edu-yrs">${esc(edu.years)}</div>` +
    `<div><h3>${esc(edu.school)}</h3><p>${esc(edu.degree)} · ${esc(edu.gpa)}</p></div>`;

  $("#footer").innerHTML =
    `<span>${esc(data.name)} — ${esc(data.contact.email)}</span>` +
    `<span>Updated ${esc(data.updated)}</span>`;
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (_) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.cssText = "position:fixed;opacity:0;top:0;left:0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (__) {}
    ta.remove();
    return ok;
  }
}

function initClipboard(email) {
  const btn = $("#copy-email");
  let timer;
  btn.addEventListener("click", async () => {
    const ok = await copyText(email);
    btn.textContent = ok ? "[copied]" : "[failed]";
    btn.dataset.copied = String(ok);
    clearTimeout(timer);
    timer = setTimeout(() => {
      btn.textContent = "[copy]";
      btn.dataset.copied = "false";
    }, 2000);
  });
}

function initTheme() {
  const root = document.documentElement;
  const label = $("#theme-label");
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function getSavedInk() {
    try {
      const saved = localStorage.getItem("cv-ink");
      return saved === "paper" || saved === "charcoal" ? saved : null;
    } catch (_) {
      return null;
    }
  }

  function resolveInitialInk() {
    const saved = getSavedInk();
    if (saved) return saved;
    if (darkQuery) return darkQuery.matches ? "charcoal" : "paper";
    return root.dataset.ink === "charcoal" ? "charcoal" : "paper";
  }

  function applyInk(ink, persist = false) {
    root.dataset.ink = ink;
    if (persist) {
      try {
        localStorage.setItem("cv-ink", ink);
      } catch (_) {}
    }
    label.textContent = ink === "paper" ? "Dark" : "Light";
    if (metaTheme) metaTheme.content = ink === "paper" ? "#F5F2EB" : "#171614";
  }

  applyInk(resolveInitialInk(), false);

  $("#theme-toggle").addEventListener("click", () => {
    applyInk(root.dataset.ink === "paper" ? "charcoal" : "paper", true);
  });

  if (darkQuery) {
    const onSchemeChange = ev => {
      if (!getSavedInk()) applyInk(ev.matches ? "charcoal" : "paper", false);
    };
    if (darkQuery.addEventListener) darkQuery.addEventListener("change", onSchemeChange);
    else if (darkQuery.addListener) darkQuery.addListener(onSchemeChange);
  }

  $("#print-btn").addEventListener("click", () => {
    $$(".arch-details").forEach(d => {
      d.open = true;
    });
    window.print();
  });
}

function initTocHighlight() {
  const links = $$(".toc a");
  const sections = links
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!sections.length || typeof IntersectionObserver === "undefined") return;

  const setActive = id => {
    links.forEach(link => {
      link.setAttribute("aria-current", String(link.getAttribute("href") === `#${id}`));
    });
  };

  setActive(sections[0].id);

  const observer = new IntersectionObserver(
    entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) setActive(visible[0].target.id);
    },
    { rootMargin: "-12% 0px -68% 0px", threshold: 0 }
  );

  sections.forEach(sec => observer.observe(sec));
}

function init() {
  const data = PROFILE_DATA;
  renderDossier(data);
  renderOverview(data);
  initExperience(data.experience, data.filters);
  renderSystems(data.cases);
  renderStack(data.stack);
  renderEducationAndFooter(data);
  initClipboard(data.contact.email);
  initTheme();
  initTocHighlight();
}

init();
