/* ══════════════════════════════════════════════════════════════════
   shell.js — the 2026 look (approved 21 Dec 2026). Pairs with shell.css.
   Adds: real wordmark, line icons for emoji in buttons/headings/labels,
   side menu (PC) / bottom menu (phone), the rose on Home, the movement
   on first load (count-up numbers). Changes nothing that is saved —
   display only. NOT loaded by the four frozen pages.
   ══════════════════════════════════════════════════════════════════ */
(function () {
  const H = document.documentElement;
  H.classList.add("fl-shell");
  H.dataset.page = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "");
  const RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!RM) { H.classList.add("fl-intro"); setTimeout(() => H.classList.remove("fl-intro"), 1600); }
  const PAGE = location.pathname.split("/").pop() || "index.html";
  const NO_MENU = /^(index\.html|event-editor\.html|boot\.html)?$/.test(PAGE);
  const P = {
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    trend: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    case: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
    flower: '<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8C12 3 15 3 15 5.5S12 6.8 12 6.8zM12 6.8C12 3 9 3 9 5.5s3 1.3 3 1.3zM14.2 9c3.5 0 3.5 3 1.2 3S14.2 9 14.2 9zM9.8 9c-3.5 0-3.5 3-1.2 3S9.8 9 9.8 9zM12 11.2V21M12 17c-2-2.5-5-2-5-2s1 3.5 5 2zM12 17c2-2.5 5-2 5-2s-1 3.5-5 2z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8S10.5 3 8 3.5 7.5 8 12 8zM12 8s1.5-5 4-4.5S16.5 8 12 8z"/>',
    clip: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
    alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
    share: '<path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 13v7h14v-7"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/>',
    file: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',
    award: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5L8 21l4-2 4 2-1-7.5"/>',
    camera: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7l2-3h4l2 3"/><circle cx="12" cy="13.5" r="3.5"/>',
    msg: '<path d="M4 5h16v11H9l-5 4z"/>',
    phone: '<path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    paper: '<path d="M20 11l-8.5 8.5a5 5 0 0 1-7-7L13 4a3.5 3.5 0 0 1 5 5l-8.5 8.5a2 2 0 0 1-3-3L14 7"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>',
    truck: '<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/>',
    cog: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.5-4.5L3 9M3 4v5h5M4 13a8 8 0 0 0 14.5 4.5L21 15M21 20v-5h-5"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3 3.8M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.6 9.6 0 0 0 4.4-1"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h1M12 11h1M16 11h0M8 15h1M12 15h1M8 18h1M12 18h4"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    cal: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h0M4 12h0M4 18h0"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    inbox: '<path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1 2h6l1-2h5"/>'
  };
  const E = { '📊':'chart','📈':'trend','🧰':'case','💐':'flower','🔐':'lock','🎂':'gift','📋':'clip','⚠':'alert','📤':'share','✅':'check',
    '📄':'file','🥳':'award','📷':'camera','🌸':'flower','💬':'msg','📞':'phone','📎':'paper','🔍':'search','🚚':'truck','⏰':'clock',
    '💰':'wallet','⚙':'cog','➕':'plus','📦':'box','🔄':'refresh','👁':'eye','🙈':'eyeoff','🧮':'calc','🧾':'receipt','🎉':'gift','🎯':'inbox','📅':'cal' };
  /* tool cards: pick the icon from the card's own title, so each card reads right */
  const BY_TITLE = [[/calculator/i,'calc'],[/quotation/i,'file'],[/expense/i,'receipt'],[/occasion/i,'gift'],[/enquir/i,'inbox'],[/calendar/i,'cal'],
    [/dashboard/i,'trend'],[/event tools/i,'case'],[/gp sheet/i,'clip'],[/admin/i,'lock'],[/proposal/i,'flower']];
  const svg = (n, cls) => '<svg class="' + (cls || 'pi') + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || '') + '</svg>';
  const RX = /(?![\u2190-\u21FF\u2122\u00A9\u00AE\u2139\u2194-\u2199\u25B2-\u25BC\u2605])(\p{Extended_Pictographic}|⚠|✅)\uFE0F?/gu;   /* arrows, ▲▼ and ★ are text, they stay */
  const SKIP = /^(SCRIPT|STYLE|TEXTAREA|INPUT|OPTION|SELECT|TITLE)$/;


  /* emoji become line icons ONLY in the app's own labels — never in client
     names, notes or message text */
  const UI = "button,a,h1,h2,h3,h4,h5,label,th,summary,legend,.btn,.chip,.fchip,.tab,.pill,.badge,.attn-hd,.attn-line,.kl,.kl2,.lbl,.t1,.sec-h,.soon-h";
  const DATA = "#approvalCard,#reviewCard,#apprStamp,.appr-stamp,#summaryBox,textarea,input,select,pre,[contenteditable],.reject-reason,.note,.notes,.ev .ev-main h2,.nm,.wa-preview,.msg";

  function brand(root) {
    root.querySelectorAll(".fl-wm:not([data-shell]):not(.rwm)").forEach(el => {
      el.dataset.shell = 1; el.innerHTML = "<img class=\"fl-wm-img\" src=\"brand/wordmark-white.png\" alt=\"Flowers.ae — The Art of Gifting\">";
    });
    const lg = root.querySelector(".logo:not([data-shell])");
    if (lg && lg.querySelector("h1") && /FLOWERS\.AE/i.test(lg.textContent)) {
      lg.dataset.shell = 1; lg.innerHTML = "<img class=\"fl-wm-img big\" src=\"brand/wordmark-white.png\" alt=\"Flowers.ae — The Art of Gifting\">";
    }
  }
  function iconBoxes(root) {
    root.querySelectorAll(".icon:not([data-shell])").forEach(el => {
      if (!RX.test(el.textContent)) return; RX.lastIndex = 0;
      const card = el.closest("a,.tool,.card") || el.parentElement;
      const t = (card.querySelector("h2,h3") || {}).textContent || "";
      const hit = BY_TITLE.find(([r]) => r.test(t));
      const em = (el.textContent.match(RX) || [""])[0].replace("\uFE0F", "");
      el.dataset.shell = 1; el.innerHTML = svg(hit ? hit[1] : (E[em] || "grid"), "pi big");
    });
  }
  function text(root) {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => {
      const p = n.parentElement;
      if (!p || SKIP.test(p.tagName) || p.closest("svg") || !p.closest(UI) || p.closest(DATA)) return 2;
      const hit = RX.test(n.nodeValue); RX.lastIndex = 0; return hit ? 1 : 2; } });
    const list = []; while (w.nextNode()) list.push(w.currentNode);
    list.forEach(n => {
      const span = document.createElement("span");
      span.innerHTML = n.nodeValue.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(RX, m => { const k = E[m.replace("\uFE0F", "")]; return k ? svg(k) : ""; });
      n.replaceWith(...span.childNodes);
    });
  }

  const SEC = { "home.html":"#34d399", "dashboard.html":"#34d399", "events.html":"#f472b6", "event-calendar.html":"#fbbf24", "enquiries.html":"#fbbf24",
    "occasions.html":"#fbbf24", "tools.html":"#fbbf24", "calculator.html":"#fbbf24", "admin.html":"#2dd4bf" };
  const ALL = { home:["home.html","Home","home"], dash:["dashboard.html","Dashboard","trend"], gp:["events.html","GP sheets","clip"], trk:["events.html#tracker","Tracker","list"],
    cal:["event-calendar.html","Calendar","cal"], enq:["enquiries.html","Enquiries","inbox"], occ:["occasions.html","Occasions","gift"], tools:["tools.html","Event Tools","grid"], adm:["admin.html","Admin","lock"] };
  function user() { try { return typeof FLApp !== "undefined" && FLApp.currentUser && FLApp.currentUser(); } catch (e) { return null; } }
  const PARENT = { "calculator.html": "tools.html" };   /* pages reached through Event Tools */
  function isOn(k, h) {
    if (h.split("#")[0] !== (PARENT[PAGE] || PAGE)) return false;
    const trk = location.hash === "#tracker";
    return k === "trk" ? trk : k === "gp" ? !trk : true;
  }
  function links(keys) {
    return keys.map(k => { const [h, l, i] = ALL[k];
      return "<a href=\"" + h + "\" title=\"" + l + "\"" + (isOn(k, h) ? " class=\"on\" aria-current=\"page\"" : "") + ">" + svg(i) + "<span>" + l + "</span></a>"; }).join("");
  }
  function menus() {
    const u = user(); if (NO_MENU || !u) return;
    const r = u.role || "staff";
    H.classList.add("has-menu");
    H.style.setProperty("--sec", SEC[PAGE] || SEC[PARENT[PAGE]] || "#34d399");
    if (!document.getElementById("flSide")) {
      const side = r === "admin" ? ["home","dash","gp","trk","cal","enq","occ","tools","adm"] : r === "ceo" ? ["dash","gp","cal","enq","tools"]
        : r === "finance" ? ["home","dash","gp","tools"] : ["home","tools"];
      const a = document.createElement("nav"); a.id = "flSide"; a.setAttribute("aria-label", "Main menu");
      a.innerHTML = "<div class=\"lg\"><img src=\"brand/wordmark-white.png\" alt=\"Flowers.ae\"></div>" + links(side);
      document.body.appendChild(a);
    }
    if (!document.getElementById("flNav")) {
      const bottom = r === "admin" ? ["home","gp","trk","cal","tools"] : r === "ceo" ? ["dash","gp","cal","enq","tools"]
        : r === "finance" ? ["home","dash","gp","tools"] : ["home","tools"];
      const n = document.createElement("nav"); n.id = "flNav"; n.setAttribute("aria-label", "Main menu");
      n.innerHTML = links(bottom).replace(/>Event Tools</, ">Tools<");
      document.body.appendChild(n);
    }
  }
  function refreshOn() {
    document.querySelectorAll("#flSide a,#flNav a").forEach(a => {
      const h = a.getAttribute("href"), k = Object.keys(ALL).find(x => ALL[x][0] === h);
      a.classList.toggle("on", !!k && isOn(k, h));
    });
  }
  const ROSE = '<svg viewBox="0 0 220 260"><path d="M120 255C118 210 112 170 116 120"/><path d="M117 200c-22-6-40-24-44-46 20 4 38 20 44 46z"/><path d="M116 165c18-10 40-12 56-2-14 12-36 14-56 2z"/><path d="M116 120c-18-2-34-16-36-34 0-16 12-28 26-30 6-14 26-18 36-6 14-4 28 8 26 24 12 10 10 30-4 38-10 10-30 12-48 8z"/><path d="M118 96c-8-6-8-18 2-22 10-4 18 6 14 14-4 8-14 10-16 8z"/><path d="M104 70c4 10 14 14 26 10M140 72c2 10-2 20-12 24M92 96c10 2 18 0 24-6"/></svg>';
  function rose() {
    if (PAGE !== "home.html" || document.querySelector(".fl-rose")) return;
    const h = document.querySelector(".header"); if (!h) return;
    h.style.position = "relative"; h.style.overflow = "hidden";
    const d = document.createElement("div"); d.className = "fl-rose"; d.innerHTML = ROSE; h.appendChild(d);
  }

  /* count-up: big money/number figures roll up once, on the first paint */
  function countUp() {
    if (RM) return;
    const NUM = /^\s*[\d,]+(\.\d+)?%?\s*$/;
    document.querySelectorAll(".kpi .big,.kpi .kv,.kpi .m,.pending .num").forEach(el => {
      const node = [...el.childNodes].find(n => n.nodeType === 3 && NUM.test(n.nodeValue));
      if (!node) return;
      const raw = node.nodeValue.trim(), pct = raw.endsWith("%"), dec = (raw.split(".")[1] || "").replace("%", "").length;
      const to = parseFloat(raw.replace(/[,%]/g, "")); if (!(to > 0)) return;
      const comma = raw.includes(","), t0 = performance.now(), D = 850;
      const fmt = v => (comma ? v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }) : v.toFixed(dec)) + (pct ? "%" : "");
      let shown = fmt(0); node.nodeValue = shown;
      const step = now => {
        if (!node.isConnected || node.nodeValue !== shown) return;          /* the page redrew: leave it */
        const p = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - p, 3);
        shown = p < 1 ? fmt(to * e) : raw; node.nodeValue = shown;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  function run(root) { brand(root); iconBoxes(root); text(root); }
  function go() {
    run(document.body); menus(); rose();
    if (location.hash === "#tracker" && PAGE === "events.html" && typeof switchTab === "function") switchTab("tracker");
    /* count up once the first data has landed: wait until the page stops redrawing for a moment */
    let counted = false, quiet; const t0 = Date.now();
    const tryCount = () => { clearTimeout(quiet); if (counted || Date.now() - t0 > 4000) return;
      quiet = setTimeout(() => { if (!counted && document.querySelector(".kpi")) { counted = true; countUp(); } }, 220); };
    tryCount();
    let t; new MutationObserver(() => { tryCount(); clearTimeout(t); t = setTimeout(() => { run(document.body); menus(); }, 60); })
      .observe(document.body, { childList: true, subtree: true });
    addEventListener("hashchange", () => { if (PAGE === "events.html" && location.hash === "#tracker" && typeof switchTab === "function") switchTab("tracker"); refreshOn(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
