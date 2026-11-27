import { PROFILE_DATA } from "./profile-data.js";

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

function renderHeader(data) {
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || "");
  $$('[data-bind="name"]').forEach(node => {
    node.textContent = data.name;
  });
  $("#kbd-hint").textContent = isMac ? "⌘K" : "Ctrl K";

  $("#pills").innerHTML =
    `<span class="pill"><span class="dot" aria-hidden="true"></span>${esc(data.status)}</span>` +
    `<span class="pill">${esc(data.location)}</span>` +
    `<span class="pill">${esc(data.timezone)}</span>`;

  $("#role-line").textContent = `${data.title} — ${data.focus}`;
  $("#summary").innerHTML = fmt(data.summary);

  const contact = data.contact;
  let actions = `<button class="btn primary" type="button" id="copy-email"><span data-copy-label>Copy email</span></button>`;
  if (contact.linkedin) {
    actions += `<a class="btn" href="${esc(contact.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`;
  }
  actions += `<a class="btn" href="${esc(contact.resume)}" target="_blank" rel="noopener">Resume PDF</a>`;
  $("#actions").innerHTML = actions;
}

function renderTelemetry(metrics) {
  $("#telemetry").innerHTML = metrics
    .map(m => `<div class="tele"><div class="v">${esc(m.value)}${m.unit ? `<small>${esc(m.unit)}</small>` : ""}</div><div class="l">${esc(m.label)}</div></div>`)
    .join("");
}

function initExperience(experience, filters) {
  $("#roles").innerHTML = experience
    .map(role =>
      `<article class="role" data-tags="${esc(role.tags.join(" "))}">
        <div class="yrs">${esc(role.years)}</div>
        <div>
          <h3>${esc(role.role)}</h3>
          <div class="co">${esc(role.company)}</div>
          <ul>${role.points.map(point => `<li>${fmt(point)}</li>`).join("")}</ul>
          <div class="tags">${esc(role.stack)}</div>
        </div>
      </article>`
    )
    .join("");

  const filtersEl = $("#filters");
  filtersEl.innerHTML = filters
    .map((f, index) => `<button class="chip" type="button" data-filter="${esc(f.id)}" aria-pressed="${index === 0}">${esc(f.label)}</button>`)
    .join("");

  function applyFilter(id) {
    let shown = 0;
    $$(".role").forEach(el => {
      const visible = id === "all" || el.dataset.tags.split(" ").includes(id);
      el.hidden = !visible;
      if (visible) shown++;
    });
    $$("#filters .chip").forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.filter === id)));
    $("#exp-count").textContent = `${shown} of ${experience.length} roles`;
  }

  filtersEl.addEventListener("click", ev => {
    const btn = ev.target.closest("[data-filter]");
    if (btn) applyFilter(btn.dataset.filter);
  });

  applyFilter("all");
}

function renderCases(cases) {
  $("#cases").innerHTML = cases
    .map(k =>
      `<button class="case" type="button" data-case="${esc(k.id)}" aria-haspopup="dialog">
        <span class="kicker">${esc(k.kicker)}</span>
        <h3>${esc(k.title)}</h3>
        <p>${esc(k.problem)}</p>
        <span class="stack">${esc(k.stack)}</span>
        <span class="impact">${k.impact.map(m => `<div><b>${esc(m.v)}</b><span>${esc(m.l)}</span></div>`).join("")}</span>
        <span class="open">View architecture</span>
      </button>`
    )
    .join("");
}

function renderStack(stack) {
  $("#matrix").innerHTML = stack
    .map(group =>
      `<div class="mrow"><dt>${esc(group.group)}</dt><dd>${group.items
        .map(item => `<span${group.primary.includes(item) ? ' class="em"' : ""}>${esc(item)}</span>`)
        .join(" ")}</dd></div>`
    )
    .join("");
}

function renderEducationAndFooter(data) {
  const edu = data.education;
  $("#edu").innerHTML = `<div class="yrs">${esc(edu.years)}</div><div><h3>${esc(edu.school)}</h3><p>${esc(edu.degree)} · ${esc(edu.gpa)}</p></div>`;
  $("#footer").innerHTML = `<span>${esc(data.name)}</span><span>${esc(data.contact.email)}</span><span>Updated ${esc(data.updated)}</span>`;
}

function createNotifier() {
  let toastTimer;
  return function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2000);
  };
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

function initClipboard(email, toast) {
  let copyTimer;

  async function copyEmail() {
    const ok = await copyText(email);
    const labels = $$("[data-copy-label]");
    if (ok) {
      labels.forEach(label => {
        label.textContent = "Copied ✓";
      });
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        labels.forEach(label => {
          label.textContent = "Copy email";
        });
      }, 2000);
      toast("Email copied");
    } else {
      toast("Copy failed — " + email);
    }
  }

  $("#copy-email").addEventListener("click", copyEmail);
  return copyEmail;
}

function initTheme() {
  const root = document.documentElement;
  const themeLabel = $("#theme-label");
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  function setTheme(theme) {
    root.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch (_) {}
    themeLabel.textContent = theme === "dark" ? "Light" : "Dark";
    if (metaTheme) metaTheme.content = theme === "dark" ? "#09090B" : "#FFFFFF";
  }

  function toggleTheme() {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  }

  setTheme(root.dataset.theme === "light" ? "light" : "dark");
  $("#theme-toggle").addEventListener("click", toggleTheme);
  $("#print-btn").addEventListener("click", () => window.print());

  return toggleTheme;
}

function createScrollLock() {
  let locks = 0;
  return {
    lock() {
      if (locks++ === 0) document.body.style.overflow = "hidden";
    },
    unlock() {
      if (--locks <= 0) {
        locks = 0;
        document.body.style.overflow = "";
      }
    }
  };
}

function goToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "auto", block: "start" });
  try {
    history.replaceState(null, "", "#" + id);
  } catch (_) {}
}

function initDrawer(cases, scrollLock, syncBackdrop) {
  const drawer = $("#drawer");
  let drawerTrigger = null;

  function openCase(id, trigger) {
    const item = cases.find(x => x.id === id);
    if (!item) return;
    drawerTrigger = trigger || document.activeElement;
    drawer.innerHTML =
      `<div class="dhead"><span class="mono">${esc(item.kicker)}</span><button class="btn" type="button" id="d-close" aria-label="Close drawer">Close <kbd>esc</kbd></button></div>
       <div class="dbody">
         <h3 id="d-title">${esc(item.title)}</h3>
         <p class="prob">${esc(item.problem)}</p>
         <h4>Architecture</h4>
         <pre aria-label="Architecture diagram">${esc(item.diagram)}</pre>
         <h4>Trade-offs</h4>
         <ol>${item.tradeoffs.map(t => `<li>${fmt(t)}</li>`).join("")}</ol>
         <h4>Stack</h4>
         <p class="dstack">${esc(item.stack)}</p>
         ${item.links && item.links.length ? `<div class="dlinks">${item.links.map(l => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("")}</div>` : ""}
       </div>`;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    syncBackdrop();
    scrollLock.lock();
    drawer.scrollTop = 0;
    $("#d-close").focus();
  }

  function closeDrawer() {
    if (!drawer.classList.contains("open")) return;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    syncBackdrop();
    scrollLock.unlock();
    if (drawerTrigger && document.contains(drawerTrigger)) drawerTrigger.focus();
  }

  $("#cases").addEventListener("click", ev => {
    const card = ev.target.closest("[data-case]");
    if (card) openCase(card.dataset.case, card);
  });
  drawer.addEventListener("click", ev => {
    if (ev.target.closest("#d-close")) closeDrawer();
  });

  return { drawer, openCase, closeDrawer };
}

function buildCommands(data, { openCase, copyEmail, toggleTheme }) {
  const contact = data.contact;
  const commands = [
    { group: "Navigate", label: "Go to Experience", run: () => goToSection("experience") },
    { group: "Navigate", label: "Go to Architecture", hint: "selected systems", run: () => goToSection("architecture") },
    { group: "Navigate", label: "Go to Skills", hint: "technical stack", run: () => goToSection("skills") },
    { group: "Navigate", label: "Go to Education", run: () => goToSection("education") },
    { group: "Navigate", label: "Back to top", run: () => window.scrollTo(0, 0) }
  ];

  data.cases.forEach(k => {
    commands.push({
      group: "Systems",
      label: "Open: " + k.title,
      hint: k.kicker.split(" · ")[0],
      run: () => {
        const trigger = document.querySelector(`[data-case="${k.id}"]`);
        openCase(k.id, trigger);
      }
    });
  });

  commands.push({ group: "Actions", label: "Copy email", hint: contact.email, run: copyEmail });
  if (contact.linkedin) {
    commands.push({ group: "Actions", label: "Open LinkedIn", run: () => window.open(contact.linkedin, "_blank", "noopener") });
  }
  commands.push({ group: "Actions", label: "Open resume PDF", hint: contact.resume, run: () => window.open(contact.resume, "_blank", "noopener") });
  commands.push({ group: "Actions", label: "Toggle light / dark theme", run: toggleTheme });
  commands.push({ group: "Actions", label: "Print / save as PDF", run: () => setTimeout(() => window.print(), 50) });

  return commands;
}

function initPalette(commands, scrollLock, syncBackdrop) {
  const palette = $("#palette");
  const pinput = $("#pinput");
  const plist = $("#plist");
  let filtered = [];
  let active = 0;
  let paletteReturn = null;

  function renderPalette() {
    const query = pinput.value.trim().toLowerCase();
    const tokens = query ? query.split(/\s+/) : [];
    filtered = commands.filter(cmd => {
      const hay = (cmd.group + " " + cmd.label + " " + (cmd.hint || "")).toLowerCase();
      return tokens.every(token => hay.includes(token));
    });

    if (active >= filtered.length) active = Math.max(0, filtered.length - 1);
    if (!filtered.length) {
      plist.innerHTML = `<li class="pempty" role="presentation">No command matches “${esc(pinput.value)}”</li>`;
      pinput.removeAttribute("aria-activedescendant");
      return;
    }

    let html = "";
    let lastGroup = "";
    filtered.forEach((cmd, index) => {
      if (cmd.group !== lastGroup) {
        html += `<li class="pgroup" role="presentation">${esc(cmd.group)}</li>`;
        lastGroup = cmd.group;
      }
      html += `<li class="popt" role="option" id="cmd-${index}" data-i="${index}" aria-selected="${index === active}"><span>${esc(cmd.label)}</span>${cmd.hint ? `<span class="hint">${esc(cmd.hint)}</span>` : ""}</li>`;
    });

    plist.innerHTML = html;
    pinput.setAttribute("aria-activedescendant", "cmd-" + active);
    const activeEl = $("#cmd-" + active);
    if (activeEl) activeEl.scrollIntoView({ block: "nearest" });
  }

  function setActive(index) {
    if (!filtered.length) return;
    active = (index + filtered.length) % filtered.length;
    $$(".popt", plist).forEach(opt => opt.setAttribute("aria-selected", String(+opt.dataset.i === active)));
    pinput.setAttribute("aria-activedescendant", "cmd-" + active);
    const activeEl = $("#cmd-" + active);
    if (activeEl) activeEl.scrollIntoView({ block: "nearest" });
  }

  function openPalette() {
    if (!palette.hidden) return;
    paletteReturn = document.activeElement;
    pinput.value = "";
    active = 0;
    palette.hidden = false;
    syncBackdrop();
    scrollLock.lock();
    renderPalette();
    pinput.focus();
  }

  function closePalette(restore) {
    if (palette.hidden) return;
    palette.hidden = true;
    syncBackdrop();
    scrollLock.unlock();
    if (restore !== false && paletteReturn && document.contains(paletteReturn)) paletteReturn.focus();
  }

  function runActive() {
    const cmd = filtered[active];
    if (!cmd) return;
    closePalette(false);
    cmd.run();
  }

  pinput.addEventListener("input", () => {
    active = 0;
    renderPalette();
  });

  pinput.addEventListener("keydown", ev => {
    if (ev.key === "ArrowDown") {
      ev.preventDefault();
      setActive(active + 1);
    } else if (ev.key === "ArrowUp") {
      ev.preventDefault();
      setActive(active - 1);
    } else if (ev.key === "Enter") {
      ev.preventDefault();
      runActive();
    } else if (ev.key === "Tab") {
      ev.preventDefault();
    } else if (ev.key === "Home" && ev.ctrlKey) {
      setActive(0);
    }
  });

  plist.addEventListener("mousemove", ev => {
    const opt = ev.target.closest(".popt");
    if (opt && +opt.dataset.i !== active) setActive(+opt.dataset.i);
  });

  plist.addEventListener("click", ev => {
    const opt = ev.target.closest(".popt");
    if (opt) {
      active = +opt.dataset.i;
      runActive();
    }
  });

  palette.addEventListener("mousedown", ev => {
    if (ev.target === palette) closePalette();
  });

  $("#open-palette").addEventListener("click", openPalette);

  return { palette, openPalette, closePalette };
}

function initGlobalKeys({ palette, openPalette, closePalette, drawer, closeDrawer }) {
  document.addEventListener("keydown", ev => {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "k") {
      ev.preventDefault();
      palette.hidden ? openPalette() : closePalette();
      return;
    }

    if (ev.key === "Escape") {
      if (!palette.hidden) {
        closePalette();
        ev.preventDefault();
      } else if (drawer.classList.contains("open")) {
        closeDrawer();
        ev.preventDefault();
      }
    }

    // Keep keyboard focus inside the open drawer.
    if (ev.key === "Tab" && drawer.classList.contains("open") && palette.hidden) {
      const focusables = $$("button, a[href]", drawer).filter(n => !n.disabled);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (ev.shiftKey && document.activeElement === first) {
        ev.preventDefault();
        last.focus();
      } else if (!ev.shiftKey && document.activeElement === last) {
        ev.preventDefault();
        first.focus();
      } else if (!drawer.contains(document.activeElement)) {
        ev.preventDefault();
        first.focus();
      }
    }
  });
}

function init() {
  const data = PROFILE_DATA;

  renderHeader(data);
  renderTelemetry(data.metrics);
  initExperience(data.experience, data.filters);
  renderCases(data.cases);
  renderStack(data.stack);
  renderEducationAndFooter(data);

  $("#brand").addEventListener("click", ev => {
    ev.preventDefault();
    window.scrollTo(0, 0);
  });

  const toast = createNotifier();
  const copyEmail = initClipboard(data.contact.email, toast);
  const toggleTheme = initTheme();

  const backdrop = $("#backdrop");
  const paletteEl = $("#palette");
  const drawerEl = $("#drawer");
  const syncBackdrop = () => {
    backdrop.hidden = paletteEl.hidden && !drawerEl.classList.contains("open");
  };

  const scrollLock = createScrollLock();
  const { drawer, openCase, closeDrawer } = initDrawer(data.cases, scrollLock, syncBackdrop);
  const commands = buildCommands(data, { openCase, copyEmail, toggleTheme });
  const { palette, openPalette, closePalette } = initPalette(commands, scrollLock, syncBackdrop);

  backdrop.addEventListener("click", () => {
    if (!palette.hidden) closePalette();
    else closeDrawer();
  });

  initGlobalKeys({ palette, openPalette, closePalette, drawer, closeDrawer });
}

init();

