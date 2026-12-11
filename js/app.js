/* js/app.js v1.6.0 (Last Rev: 2026-12-10) */
/* app.js - page shell: builds the grouped tool menu from the <section class="tool"> elements, routes
   between tools with the URL hash (#tool?field=value), keeps share links in sync with the inputs,
   adds Copy Link / Copy Results buttons, runs the Ctrl+K search, and fills in the footer.
   Must load last: every tool file has registered itself with Calc.UI by now. */
(function () {
  "use strict";
  const U = Calc.UI, $ = U.$;

  const sections = [...document.querySelectorAll("section.tool")];
  const toolIds = sections.map(s => s.dataset.tool);
  const DEFAULT_TOOL = toolIds[0];
  const EXTERNAL = [{ group: "Reference", title: "SSL Certificate Checker", href: "https://sslchecker.ilhs.app/" }];
  let current = null;

  /* ---------- Tool menu ---------- */
  const nav = $("toolnav");
  const groups = [];
  sections.filter(s => s.dataset.group).forEach(s => {
    let g = groups.find(x => x.name === s.dataset.group);
    if (!g) groups.push(g = { name: s.dataset.group, items: [] });
    g.items.push({ id: s.dataset.tool, title: s.dataset.title, summary: s.dataset.summary });
  });
  // Home (the overview, the default page) sits above the groups.
  const homeUl = document.createElement("ul");
  const homeLi = document.createElement("li");
  const homeA = U.el("a", "", "Home: All Tools");
  homeA.href = "#home";
  homeA.dataset.tool = "home";
  homeLi.appendChild(homeA);
  homeUl.appendChild(homeLi);
  nav.appendChild(homeUl);
  groups.forEach(g => {
    const wrap = U.el("div", "group");
    wrap.appendChild(U.el("p", "nav-group", g.name));
    const ul = document.createElement("ul");
    g.items.forEach(item => {
      const li = document.createElement("li");
      const a = U.el("a", "", item.title);
      a.href = `#${item.id}`;
      a.dataset.tool = item.id;
      li.appendChild(a);
      ul.appendChild(li);
    });
    EXTERNAL.filter(x => x.group === g.name).forEach(x => {
      const li = document.createElement("li");
      const a = U.el("a", "ext", x.title);
      a.href = x.href;
      a.rel = "noopener";
      li.appendChild(a);
      ul.appendChild(li);
    });
    wrap.appendChild(ul);
    nav.appendChild(wrap);
  });

  /* ---------- Home: every tool by group, with its one-line summary ---------- */
  const homeGrid = $("home-grid");
  groups.forEach(g => {
    const card = U.el("div", "home-group");
    card.appendChild(U.el("h3", "", g.name));
    const ul = U.el("ul", "tool-list");
    const add = (title, href, summary, external) => {
      const li = document.createElement("li");
      const a = U.el("a", external ? "ext" : "", title);
      a.href = href;
      if (external) a.rel = "noopener";
      a.appendChild(U.el("span", "", summary));
      li.appendChild(a);
      ul.appendChild(li);
    };
    g.items.forEach(item => add(item.title, `#${item.id}`, item.summary));
    EXTERNAL.filter(x => x.group === g.name).forEach(x => add(x.title, x.href, "Decode pasted certificates, chains, and .ovpn files", true));
    card.appendChild(ul);
    homeGrid.appendChild(card);
  });

  // The menu is always open beside the tools on wide screens and collapsible on narrow ones.
  const navWrap = $("toolnav-wrap");
  const wide = window.matchMedia("(min-width: 960px)");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const syncNav = () => { navWrap.open = wide.matches; };
  wide.addEventListener("change", syncNav);
  syncNav();

  /* ---------- Share state ---------- */
  // A field is shareable if it has an id, is not a password/file box, and is not marked data-nostate.
  const stateFields = section => [...section.querySelectorAll("input[id], select[id], textarea[id]")]
    .filter(el => !("nostate" in el.dataset) && !["password", "file", "search"].includes(el.type) && !el.closest("[data-nostate]"));
  const keyFor = (tool, el) => (el.id.startsWith(`${tool}-`) ? el.id.slice(tool.length + 1) : el.id);
  const valueOf = el => (el.type === "checkbox" ? (el.checked ? "1" : "0") : el.value);
  const defaults = {};

  function captureDefaults(section) {
    const tool = section.dataset.tool;
    defaults[tool] = {};
    stateFields(section).forEach(el => { defaults[tool][keyFor(tool, el)] = valueOf(el); });
    const def = U.tools[tool];
    if (def && def.getState) Object.assign(defaults[tool], def.getState());
  }

  function currentState(tool) {
    const section = $(`t-${tool}`);
    const state = {};
    stateFields(section).forEach(el => {
      const k = keyFor(tool, el), v = valueOf(el);
      if (v !== defaults[tool][k]) state[k] = v;
    });
    const def = U.tools[tool];
    if (def && def.getState) {
      Object.entries(def.getState()).forEach(([k, v]) => { if (v !== defaults[tool][k]) state[k] = v; });
    }
    return state;
  }

  function hashFor(tool, state) {
    const qs = new URLSearchParams(state).toString();
    return `#${tool}${qs ? `?${qs}` : ""}`;
  }

  function applyState(tool, params) {
    const section = $(`t-${tool}`);
    const def = U.tools[tool];
    const changed = [];
    Object.entries(params).forEach(([k, v]) => {
      const el = $(`${tool}-${k}`) || $(k);
      if (!el || !section.contains(el) || "nostate" in el.dataset) return;
      if (el.type === "checkbox") el.checked = v === "1";
      else el.value = v;
      changed.push(el);
    });
    // Selects that drive other fields go first, so dependent fields keep their shared values.
    changed.sort((a, b) => (a.tagName === "SELECT" ? -1 : 0) - (b.tagName === "SELECT" ? -1 : 0));
    changed.forEach(el => { el.dispatchEvent(new Event("change", { bubbles: true })); el.dispatchEvent(new Event("input", { bubbles: true })); });
    if (def && def.setState) def.setState(params);
    if (def && def.afterSetState) def.afterSetState(params);
  }

  const syncHash = U.debounce(() => {
    if (!current) return;
    const h = hashFor(current, currentState(current));
    if (location.hash !== h) history.replaceState(null, "", h);
  }, 300);

  /* ---------- Reset ---------- */
  // Every box, menu, and checkbox goes back to how the page first showed it, then fires its events so
  // results redraw. Row lists and output areas are the tool's own (restoreExamples / reset).
  const initial = new Map();
  const controls = section => [...section.querySelectorAll("input, select, textarea")].filter(el => !el.closest(".list-row, .storage-row"));
  function resetTool(section) {
    const def = U.tools[section.dataset.tool];
    const list = controls(section).filter(el => initial.has(el));
    list.forEach(el => { const v = initial.get(el); if (el.type === "checkbox") el.checked = v; else el.value = v; });
    // Menus first: some of them fill other boxes.
    list.sort((a, b) => (b.tagName === "SELECT") - (a.tagName === "SELECT"));
    list.forEach(el => { const v = initial.get(el); if (el.type === "checkbox") el.checked = v; else el.value = v; el.dispatchEvent(new Event("input", { bubbles: true })); el.dispatchEvent(new Event("change", { bubbles: true })); });
    if (def && def.restoreExamples) def.restoreExamples();
    if (def && def.reset) def.reset();
  }

  /* ---------- Tool header buttons ---------- */
  // Copy Results: the tool name, every visible result (tables, boxes, outputs, check lists, and any
  // text the tool adds itself), then a link that reopens the tool with the same inputs.
  function resultsText(section) {
    const tool = section.dataset.tool;
    const parts = [section.querySelector(".tool-head h2").textContent];
    section.querySelectorAll(".result-table:not([hidden]), .result-box:not([hidden]), .output:not([hidden]), .issues").forEach(node => {
      if (node.closest("[hidden]") || node.closest(".print-only")) return;
      if (node.tagName === "TABLE") {
        node.querySelectorAll("tr").forEach(tr => {
          const cells = [...tr.children].filter(c => !c.classList.contains("copy-cell")).map(c => c.innerText.trim().replace(/\s*\n\s*/g, ", "));
          if (cells.join("")) parts.push(cells.join("\t"));
        });
      } else if (node.tagName === "UL") node.querySelectorAll("li").forEach(li => parts.push(`- ${li.textContent.trim()}`));
      else parts.push(node.innerText.trim());
    });
    const def = U.tools[tool], extra = def && def.resultsText && def.resultsText();
    if (extra) parts.push(extra);
    if (parts.length === 1) parts.push("No results yet.");
    parts.push("", `Link: ${location.origin}${location.pathname}${hashFor(tool, currentState(tool))}`);
    return parts.join("\n");
  }
  sections.filter(s => s.dataset.tool !== "home").forEach(section => {
    const head = section.querySelector(".tool-head");
    const actions = U.el("div", "tool-actions");
    const link = U.el("button", "btn small", "Copy Link");
    link.type = "button";
    link.title = "Copy a link to this tool with your current inputs";
    link.addEventListener("click", () => {
      const tool = section.dataset.tool;
      U.copyText(`${location.origin}${location.pathname}${hashFor(tool, currentState(tool))}`, "Link copied");
    });
    const copy = U.el("button", "btn small", "Copy Results");
    copy.type = "button";
    copy.addEventListener("click", () => U.copyText(resultsText(section), "Results copied"));
    actions.append(link);
    if (!(U.tools[section.dataset.tool] || {}).noResults) actions.append(copy);
    // Every tool with inputs gets Reset. Tools with example rows call it Restore Examples and also get
    // Clear All, which resets the rest of the page and then empties the rows.
    const def = U.tools[section.dataset.tool];
    const button = (label, fn) => {
      const b = U.el("button", "btn small", label);
      b.type = "button";
      b.addEventListener("click", () => { fn(); syncHash(); });
      actions.appendChild(b);
    };
    if (def && def.clearAll) {
      button("Clear all", () => { resetTool(section); def.clearAll(); });
      button("Restore Examples", () => resetTool(section));
    } else if (controls(section).length) button("Reset", () => resetTool(section));
    head.appendChild(actions);
    section.addEventListener("input", syncHash);
    section.addEventListener("change", syncHash);
    section.addEventListener("click", e => { if (e.target.closest(".remove-row, .chip, [id$='-add']")) syncHash(); });
  });

  // Static reference tables (IP Reference) get their header labels for the stacked phone layout.
  document.querySelectorAll(".data-table").forEach(U.labelCells);

  /* ---------- Init every tool, then route ---------- */
  sections.forEach(section => {
    const def = U.tools[section.dataset.tool];
    try {
      if (def && def.init) def.init();
    } catch (e) {
      console.error(`Tool "${section.dataset.tool}" failed to start`, e);
    }
    captureDefaults(section);
    controls(section).forEach(el => initial.set(el, el.type === "checkbox" ? el.checked : el.value));
  });

  function parseHash() {
    const [tool, query] = location.hash.slice(1).split("?");
    const params = Object.fromEntries(new URLSearchParams(query || ""));
    // Old links and legacy tab names keep working.
    const aliases = { "": DEFAULT_TOOL, resolutions: "resolution", subnet: "ipv4", vlsm: "planner", v6plan: "planner" };
    return { id: toolIds.includes(tool) ? tool : aliases[tool] || DEFAULT_TOOL, params };
  }

  function activate(id, { focus } = {}) {
    current = id;
    sections.forEach(s => s.classList.toggle("active", s.dataset.tool === id));
    nav.querySelectorAll("a[data-tool]").forEach(a => {
      if (a.dataset.tool === id) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    const section = $(`t-${id}`);
    document.title = id === "home" ? "IT Reference Calculator | ILHS" : `${section.dataset.title} | IT Reference Calculator | ILHS`;
    if (!wide.matches) navWrap.open = false;
    document.body.classList.toggle("is-home", id === "home");
    if (focus) {
      // Jump straight into the first box only with a mouse or trackpad; on touch screens focusing a box
      // opens the keyboard on every tool change, so focus the page content instead.
      const first = finePointer.matches && section.querySelector("input:not([type=checkbox]), textarea, select");
      (first || $("main")).focus({ preventScroll: true });
      window.scrollTo({ top: 0 });
    }
  }

  function route(opts) {
    const { id, params } = parseHash();
    activate(id, opts);
    if (Object.keys(params).length) applyState(id, params);
  }
  document.querySelector(".skip").addEventListener("click", e => { e.preventDefault(); $("main").focus(); });
  window.addEventListener("hashchange", () => route({ focus: true }));
  nav.addEventListener("click", e => {
    const a = e.target.closest("a[data-tool]");
    if (!a) return;
    e.preventDefault();
    if (a.dataset.tool !== current) {
      history.pushState(null, "", hashFor(a.dataset.tool, currentState(a.dataset.tool)));
      activate(a.dataset.tool, { focus: true });
    }
  });
  window.addEventListener("popstate", () => route({ focus: false }));
  route({ focus: false });

  /* ---------- Search palette (Ctrl+K or /) ---------- */
  const palette = $("palette"), pInput = $("palette-input"), pList = $("palette-list");
  const index = sections.map(s => ({ id: s.dataset.tool, title: s.dataset.title, group: s.dataset.group, text: `${s.dataset.title} ${s.dataset.group} ${s.dataset.keywords || ""}`.toLowerCase() }));
  let selected = 0, matches = index;
  function renderPalette() {
    const terms = pInput.value.toLowerCase().split(/\s+/).filter(Boolean);
    matches = index.filter(t => terms.every(term => t.text.includes(term)));
    selected = Math.min(selected, Math.max(0, matches.length - 1));
    pList.innerHTML = "";
    if (!matches.length) { pList.appendChild(U.el("li", "empty", "No tools match. Try another word.")); return; }
    matches.forEach((m, i) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = `#${m.id}`;
      a.setAttribute("role", "option");
      a.setAttribute("aria-selected", i === selected ? "true" : "false");
      a.append(U.el("span", "", m.title), U.el("span", "grp", m.group));
      a.addEventListener("click", e => { e.preventDefault(); go(m.id); });
      li.appendChild(a);
      pList.appendChild(li);
    });
  }
  function go(id) {
    palette.close();
    if (id !== current) {
      history.pushState(null, "", hashFor(id, currentState(id)));
      activate(id, { focus: true });
    }
  }
  function openPalette() {
    pInput.value = "";
    selected = 0;
    renderPalette();
    palette.showModal();
    pInput.focus();
  }
  $("search-open").addEventListener("click", openPalette);
  pInput.addEventListener("input", () => { selected = 0; renderPalette(); });
  pInput.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") { selected = Math.min(selected + 1, matches.length - 1); renderPalette(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { selected = Math.max(selected - 1, 0); renderPalette(); e.preventDefault(); }
    else if (e.key === "Enter" && matches[selected]) { go(matches[selected].id); e.preventDefault(); }
  });
  palette.addEventListener("click", e => { if (e.target === palette) palette.close(); });
  document.addEventListener("keydown", e => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) {
      e.preventDefault();
      if (palette.open) palette.close(); else openPalette();
    }
  });

  /* ---------- Footer: version + build time ---------- */
  // No build step, so "build time" is the newest Last-Modified across the page's own files as
  // served (when they were last deployed). On Cloudflare the Worker supplies the header.
  function formatEastern(date) {
    const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZoneName: "short",
    }).formatToParts(date).map(p => [p.type, p.value]));
    return `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute} ${parts.timeZoneName}`;
  }
  async function newestAssetDate() {
    if (location.protocol === "file:") return new Date(document.lastModified);
    const urls = [
      location.href.split("#")[0],
      ...[...document.querySelectorAll("link[rel=stylesheet][href], link[rel=icon][href], script[src]")].map(el => el.href || el.src),
    ];
    const dates = await Promise.all(urls.map(url =>
      fetch(url, { method: "HEAD", cache: "no-cache" })
        .then(res => res.headers.get("Last-Modified"))
        .then(h => (h ? new Date(h) : null))
        .catch(() => null)));
    const valid = dates.filter(d => d && !isNaN(d));
    return valid.length ? new Date(Math.max(...valid)) : null;
  }
  const buildInfo = $("build-info");
  // The app name is already in the header, so the footer gives just the version and build time.
  buildInfo.textContent = `Version ${Calc.VERSION}`;
  newestAssetDate().then(date => { if (date) buildInfo.textContent += `, built ${formatEastern(date)}`; });

  /* ---------- Offline support ---------- */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || ["localhost", "127.0.0.1"].includes(location.hostname))) {
    navigator.serviceWorker.register("sw.js").catch(err => console.warn("Offline mode unavailable:", err));
  }

  /* ---------- Install button (Chromium only; other browsers install from their own menu) ---------- */
  const installBtn = $("install-btn");
  let installPrompt = null;
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); installPrompt = e; installBtn.hidden = false; });
  window.addEventListener("appinstalled", () => { installPrompt = null; installBtn.hidden = true; });
  installBtn.addEventListener("click", async () => {
    if (!installPrompt) return;
    const p = installPrompt; installPrompt = null; installBtn.hidden = true;
    await p.prompt();
  });
})();
