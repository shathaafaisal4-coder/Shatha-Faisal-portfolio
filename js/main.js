/* Portfolio v3 — progressive enhancement only. Every section is readable without JS. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- header: scrolled state, mobile menu, active section ---------- */
  var header = $(".site-header");
  if ("IntersectionObserver" in window) {
    var sentinel = document.createElement("div");
    sentinel.className = "scroll-sentinel"; sentinel.setAttribute("aria-hidden", "true");
    document.body.insertBefore(sentinel, document.body.firstChild);
    new IntersectionObserver(function (en) { header.classList.toggle("scrolled", !en[0].isIntersecting); }).observe(sentinel);
  } else {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () { header.classList.toggle("scrolled", window.scrollY > 8); ticking = false; });
    }, { passive: true });
  }

  var toggle = $(".nav-toggle"), links = $("#nav-links");
  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    links.classList.toggle("open", open);
  });
  $$("a", links).forEach(function (a) {
    a.addEventListener("click", function () {
      links.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Open menu");
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && links.classList.contains("open")) { toggle.click(); toggle.focus(); }
  });

  var navMap = {};
  $$("a[href^='#']", links).forEach(function (a) { navMap[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id; if (id === "learning") id = "skills";
        $$("a", links).forEach(function (a) { a.classList.remove("active"); });
        if (navMap[id] && id !== "contact") navMap[id].classList.add("active");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["data-detective", "airport", "automation", "systems", "skills", "learning", "background", "contact"].forEach(function (id) {
      var el = document.getElementById(id); if (el) spy.observe(el);
    });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = $$(".reveal");
  if (!reduced && "IntersectionObserver" in window) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); ro.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    reveals.forEach(function (el) { ro.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- generic tablist keyboard support ---------- */
  function arrowNav(list, selector) {
    list.addEventListener("keydown", function (e) {
      var tabs = $$(selector, list), i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var n = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") n = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") n = 0;
      if (e.key === "End") n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); tabs[n].focus(); if (!tabs[n].dataset.play) tabs[n].click(); }
    });
  }

  /* ---------- DATA DETECTIVE: screenshot stage + live play ---------- */
  var stageTabs = $(".stage-tabs"), view = $("#stage-view"), cap = $("#stage-cap"), urlBar = $("#stage-url");
  var stageHTML = view.innerHTML;
  if (stageTabs) {
    $$("button", stageTabs).forEach(function (b, i) { b.setAttribute("tabindex", i === 0 ? "0" : "-1"); });
    stageTabs.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      $$("button", stageTabs).forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); x.setAttribute("tabindex", x === b ? "0" : "-1"); });
      if (b.dataset.play) {
        view.classList.add("playing");
        view.innerHTML = '<iframe src="' + b.dataset.play + '" title="DATA DETECTIVE, live game" allow="fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>';
        urlBar.textContent = "data-detective / live";
        cap.innerHTML = 'You are playing the live game. For the full experience, <a href="' + b.dataset.play + '" target="_blank" rel="noopener noreferrer">open it in a new tab ↗</a>.';
        return;
      }
      view.classList.remove("playing");
      if (!$("#stage-img")) view.innerHTML = stageHTML;
      var img = $("#stage-img"), zoom = $("#stage-zoom");
      var base = "assets/img/" + b.dataset.img;
      img.srcset = base + "-640.webp 640w, " + base + "-1200.webp 1200w";
      img.src = base + "-1200.webp";
      img.alt = b.dataset.alt;
      zoom.dataset.full = "assets/img/" + b.dataset.img + ".jpg";
      zoom.dataset.cap = b.dataset.alt;
      urlBar.textContent = b.dataset.url;
      cap.textContent = "Real screenshots. “Play it here” loads the live game in this frame.";
    });
    arrowNav(stageTabs, "button");
  }

  /* ---------- DATA DETECTIVE: case board ---------- */
  var CASES = [
    { lv: "Level 01 · Case 01", nm: "Data Crime Scene", sk: "Data quality",
      brief: "Today's operational report shows an 18% drop in station performance. Before anyone reacts, someone has to check the numbers behind it.",
      trains: "Data quality: finding and handling nine hidden problems in an operations extract before any figure is reported.",
      link: '<a href="#automation">The cleaning rules in the Payload Data System</a>: the same check, applied to real daily flight sheets.' },
    { lv: "Level 01 · Case 02", nm: "The Misleading KPI", sk: "KPI definition",
      brief: "A report says customer complaints rose 32%. Management is worried and wants action.",
      trains: "Reading a KPI critically: whether the base is comparable, and whether a count is being read as a rate.",
      link: '<a href="#automation">Written KPI definitions</a> for the payload dashboards, such as acceptance rate = actual ÷ estimated.' },
    { lv: "Level 01 · Case 03", nm: "The Visualization Trap", sk: "Chart choice",
      brief: "Management meets in an hour and wants one chart for the board. Two datasets are ready.",
      trains: "Choosing a chart that leads the audience to the right conclusion, not just a striking one.",
      link: '<a href="#case-hajj">Hajj 2026 Report</a>: each chart titled with the finding it shows.' },
    { lv: "Level 02 · Data Scout", nm: "The Hidden Outlier", sk: "Outliers",
      brief: "A routine operational report looks normal at first glance. But someone noticed that one record does not belong. Your job is to find it.",
      trains: "Finding the record that does not belong, and deciding whether it is a data error or a real event.",
      link: '<a href="#case-crew">Crew Accommodation</a>: the 0–7-day rule that keeps outliers out of the average stay.' },
    { lv: "Level 03 · Clue Hunter", nm: "The Case of the Connected Clues", sk: "Joining evidence",
      brief: "Flight SV417 left late today, and its numbers don't match the plan. No single record explains why. Your job is to find out what happened by connecting the clues.",
      trains: "Connecting records from different sources to explain a gap that no single record explains.",
      link: '<a href="#case-recon">Plan vs. Actual</a>: e-mailed plan updates linked to the station\'s daily sheet.' },
    { lv: "Level 04 · Pattern Detective", nm: "The Pattern Behind the Numbers", sk: "Trends over time",
      brief: "Delays at the station look worse this month, but no single day explains it. The answer is hidden in how the numbers behave across days.",
      trains: "Reading a pattern across days instead of looking for one bad day.",
      link: '<a href="#case-payload">Payload Data System</a>: the daily estimated vs. actual payload trend.' },
    { lv: "Level 05 · Data Investigator", nm: "The Unexpected Drop", sk: "Segmentation",
      brief: "The number of orders suddenly dropped on one day. Management wants to know when it happened and why.",
      trains: "Finding when a change happened, then splitting the data by segment (online and in-store) to see why.",
      link: '<a href="#case-crew">Crew Accommodation</a>: month, airline, hotel and day filters for breaking down demand.' },
    { lv: "Level 06 · Analytical Agent", nm: "The Case of the Delayed Operations", sk: "Process analysis",
      brief: "Some ground activities are taking longer than planned. The operations team wants to know where the delays are happening.",
      trains: "Locating where in a process time is lost, instead of blaming the process as a whole.",
      link: '<a href="#airport">Airport operations context</a>: the kind of question an operations team asks every day.' },
    { lv: "Level 07 · Case Specialist", nm: "The Multiple Cases Incident", sk: "Prioritisation",
      brief: "Three operational cases landed on your desk at the same time. Each one needs an investigation and a decision. One of them is getting worse by the minute.",
      trains: "Triage: deciding which case to investigate first, then deciding each one on its evidence.",
      link: '<a href="#airport">Operational reporting</a>, where several data requests arrive at once.' },
    { lv: "Level 08 · Master Data Detective", nm: "The Truth Behind the Numbers", sk: "Root cause",
      brief: "Management says on-time departures have collapsed and blames low productivity. Before anyone acts, find out what really happened.",
      trains: "Testing a ready-made explanation against the data and finding the real root cause.",
      link: '<a href="#case-recon">Plan vs. Actual</a>: explaining a shortage with evidence instead of assumptions.' }
  ];
  var board = $("#cases");
  if (board) {
    CASES.forEach(function (c, i) {
      var b = document.createElement("button");
      b.className = "case-btn"; b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", i === 0 ? "true" : "false");
      b.setAttribute("tabindex", i === 0 ? "0" : "-1");
      b.setAttribute("aria-controls", "case-file");
      b.innerHTML = '<span class="lv">' + c.lv + '</span><span class="nm">' + c.nm + '</span><span class="sk">' + c.sk + '</span>';
      b.addEventListener("click", function () { openCase(i, b); });
      board.appendChild(b);
    });
    arrowNav(board, ".case-btn");
  }
  function openCase(i, btn) {
    var c = CASES[i];
    $$(".case-btn", board).forEach(function (x) { x.setAttribute("aria-selected", String(x === btn)); x.setAttribute("tabindex", x === btn ? "0" : "-1"); });
    $("#cf-stamp").textContent = c.lv.toUpperCase() + " · OPEN";
    $("#cf-title").textContent = c.nm;
    $("#cf-brief").textContent = "“" + c.brief + "”";
    $("#cf-skill").textContent = c.trains;
    $("#cf-link").innerHTML = c.link;
    var file = $("#case-file");
    if (!reduced && file.animate) file.animate([{ opacity: .4, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: 260, easing: "ease-out" });
  }

  /* ---------- Airport case-study tabs (deep-linkable) ---------- */
  var apTabs = $(".ap-tabs");
  function showCase(id, focus) {
    var tab = $("[aria-controls='" + id + "']", apTabs); if (!tab) return false;
    $$("[role=tab]", apTabs).forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on)); t.setAttribute("tabindex", on ? "0" : "-1");
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
    return true;
  }
  if (apTabs) {
    apTabs.addEventListener("click", function (e) { var t = e.target.closest("[role=tab]"); if (t) showCase(t.getAttribute("aria-controls")); });
    arrowNav(apTabs, "[role=tab]");
    showCase("case-payload");
    var fromHash = function () {
      var id = location.hash.slice(1);
      if (/^case-/.test(id) && showCase(id)) {
        setTimeout(function () { apTabs.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }); }, 0);
      }
    };
    window.addEventListener("hashchange", fromHash);
    fromHash();
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[href^='#case-']"); if (!a) return;
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      var id = a.getAttribute("href").slice(1);
      if (history.pushState) history.pushState(null, "", "#" + id);
      fromHash();
    });
  }

  /* ---------- Cleaning-rule lab (re-creation of the documented Clean-layer rules) ---------- */
  var labIn = $("#lab-in"), trace = $("#lab-trace"), result = $("#lab-result");
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function show(s) { return esc(s).replace(/ /g, "⍽"); }
  function runLab() {
    var raw = labIn.value, steps = [];
    var s1 = raw.replace(/ /g, " ");
    steps.push(["SUBSTITUTE(x, UNICHAR(160), \" \")", raw === s1 ? "no hidden spaces found" : "hidden non-breaking space replaced", s1]);
    var s2 = s1.trim().replace(/\s+/g, " ");
    steps.push(["TRIM(x)", s1 === s2 ? "nothing to trim" : "leading, trailing and repeated spaces removed", s2]);
    var s3 = s2.toUpperCase();
    steps.push(["UPPER(x)", s2 === s3 ? "already upper case" : "case made consistent", s3]);
    var status, qty, note;
    if (s3 === "" || s3 === "NIL" || s3 === "NILL" || s3 === "NULL") {
      status = "No issue"; qty = "0"; note = "Empty or NIL-style entry → treated as no cargo left behind";
    } else {
      var m = s3.match(/^(\d+(?:\.\d+)?)/);
      if (m) { status = "Lift-behind"; qty = m[1] + " kg"; note = "Leading number extracted, unit text ignored"; }
      else { status = "Check"; qty = "0 (excluded)"; note = "Not numeric (e.g. MAX ALLOWED) → kept out of totals"; }
    }
    steps.push(["IFERROR / text parse", note, null]);
    trace.innerHTML = steps.map(function (st, i) {
      return '<li><span>' + (i + 1) + '</span><span><code>' + esc(st[0]) + '</code> ' + esc(st[1]) + (st[2] !== null ? ' → <code>"' + show(st[2]) + '"</code>' : "") + '</span></li>';
    }).join("");
    var cls = status === "No issue" ? "ok" : status === "Check" ? "warn" : "";
    result.innerHTML = '<div><span>Raw</span><b><code>"' + show(raw) + '"</code></b></div><div><span>Status flag</span><b class="' + cls + '">' + status + '</b></div><div><span>Quantity</span><b>' + qty + '</b></div>';
  }
  if (labIn) {
    labIn.addEventListener("input", function () {
      $$(".chips button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.v === labIn.value)); });
      runLab();
    });
    $$(".chips button").forEach(function (b) {
      b.addEventListener("click", function () {
        $$(".chips button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        labIn.value = b.dataset.v; runLab();
      });
    });
    runLab();
  }

  /* ---------- Skills filter by evidence ---------- */
  var evf = $(".ev-filter");
  if (evf) evf.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    $$("button", evf).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
    var f = b.dataset.ev;
    $$("#skill-cats li[data-ev]").forEach(function (li) {
      li.classList.toggle("dim", f !== "all" && li.dataset.ev.split(" ").indexOf(f) < 0);
    });
    $$("#skill-cats .skill-cat").forEach(function (cat) {
      cat.hidden = !$$("li[data-ev]:not(.dim)", cat).length;
    });
  });

  /* ---------- Lightbox ---------- */
  var lb = $("#lightbox"), lbCap = $("p", lb), lbImg = document.createElement("img"), lbClose = $(".lightbox-close", lb), lastFocus = null;
  document.addEventListener("click", function (e) {
    var z = e.target.closest(".zoom"); if (!z) return;
    var img = $("img", z);
    lastFocus = z;
    lbImg.src = z.dataset.full || img.src;
    if (!lbImg.parentNode) lb.insertBefore(lbImg, lbCap);
    lbImg.alt = img ? img.alt : "";
    lbCap.textContent = z.dataset.cap || (img ? img.alt : "");
    lb.hidden = false; document.body.style.overflow = "hidden"; lbClose.focus();
  });
  function closeLb() { lb.hidden = true; lbImg.removeAttribute("src"); lbImg.remove(); document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  lbClose.addEventListener("click", closeLb);
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "Tab") { e.preventDefault(); lbClose.focus(); }
  });
})();
