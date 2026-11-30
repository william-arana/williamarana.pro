// Meta lead re-engage list demo (/portfolio/meta-leads/). All data is made up.
// Runs from waInitPage() so it works after a router page swap too.
(function () {
  var TZ = {
    ET: { zone: "America/New_York", label: "Eastern" },
    CT: { zone: "America/Chicago", label: "Central" },
    MT: { zone: "America/Denver", label: "Mountain" },
    AZ: { zone: "America/Phoenix", label: "Arizona" },
    PT: { zone: "America/Los_Angeles", label: "Pacific" }
  };
  var SEG = {
    callback:   { name: "Asked for a callback", pts: 40, rule: "Talked to the owner, who asked us to call back. They're expecting it, so they go first." },
    new:        { name: "Never called",         pts: 34, rule: "Filled out the form and nobody ever dialed. These slipped through the first-touch window." },
    gatekeeper: { name: "Reached the office",   pts: 24, rule: "Got the front desk or a tech, not the owner. Next call goes in at the time they gave." },
    voicemail:  { name: "Voicemail only",       pts: 18, rule: "One or more attempts, no pickup. Fewer points with every extra try." },
    stale:      { name: "Older than 30 days",   pts: 8,  rule: "Form is over a month old. Email first, then a call if they open it." }
  };
  var ORDER = ["callback", "new", "gatekeeper", "voicemail", "stale"];
  var TECH = { "1-5": 4, "6-15": 12, "16-30": 15, "31+": 10 };

  // s: status, d: days since form, h: hours since last touch (null = never), tries: dial attempts
  var LEADS = [
    { id: 1,  c: "Desert Peak Heating & Air", n: "Rick Alvarado", t: "Owner", city: "Mesa", st: "AZ", tz: "AZ", ph: "(480) 555-0142", s: "callback", d: 5, h: 70, tries: 2, techs: "6-15", plans: true, best: "Afternoon", lang: "en", ad: "Your logo on every thermostat", said: "We install 40 to 50 a month. Want to see pricing.", hist: ["Talked 3 days ago: in the attic, asked for a call after 2 PM", "No answer 4 days ago"] },
    { id: 2,  c: "Lone Star Comfort Co.", n: "Dana Whitfield", t: "General manager", city: "San Antonio", st: "TX", tz: "CT", ph: "(210) 555-0187", s: "new", d: 3, h: null, tries: 0, techs: "16-30", plans: true, best: "Morning", lang: "en", ad: "Stop losing maintenance customers", said: "Interested in the retention side.", hist: [] },
    { id: 3,  c: "Bayside Air Pros", n: "Marcus Lee", t: "Owner", city: "Tampa", st: "FL", tz: "ET", ph: "(813) 555-0119", s: "voicemail", d: 9, h: 96, tries: 3, techs: "6-15", plans: false, best: "Morning", lang: "en", ad: "Your logo on every thermostat", said: "", hist: ["Voicemail 4 days ago", "No answer 6 days ago", "Voicemail 8 days ago"] },
    { id: 4,  c: "Cardinal Climate Services", n: "Beth Kowalski", t: "Office manager", city: "Columbus", st: "OH", tz: "ET", ph: "(614) 555-0163", s: "gatekeeper", d: 6, h: 52, tries: 2, techs: "16-30", plans: true, best: "Midday", lang: "en", ad: "Stop losing maintenance customers", said: "Owner is Tom. Best to call before 10.", hist: ["Talked to Beth 2 days ago: owner Tom in the field, try before 10 AM", "No answer 5 days ago"] },
    { id: 5,  c: "Redwood Home Comfort", n: "Kyle Brennan", t: "Owner", city: "Santa Rosa", st: "CA", tz: "PT", ph: "(707) 555-0128", s: "new", d: 11, h: null, tries: 0, techs: "1-5", plans: false, best: "Afternoon", lang: "en", ad: "Your logo on every thermostat", said: "Small shop, just me and two techs.", hist: [] },
    { id: 6,  c: "Hernández Heating & Cooling", n: "Luis Hernández", t: "Owner", city: "El Paso", st: "TX", tz: "MT", ph: "(915) 555-0174", s: "callback", d: 8, h: 120, tries: 2, techs: "6-15", plans: true, best: "Morning", lang: "es", ad: "Anuncio en español", said: "Prefiero hablar en español.", hist: ["Talked 5 days ago in Spanish: wants to loop in his son, call next week", "No answer 7 days ago"] },
    { id: 7,  c: "Blue Ridge Mechanical", n: "Sarah Pruitt", t: "Co-owner", city: "Asheville", st: "NC", tz: "ET", ph: "(828) 555-0151", s: "voicemail", d: 19, h: 210, tries: 4, techs: "31+", plans: true, best: "Midday", lang: "en", ad: "Stop losing maintenance customers", said: "", hist: ["Voicemail 9 days ago", "Voicemail 12 days ago", "No answer 15 days ago", "No answer 18 days ago"] },
    { id: 8,  c: "Prairie Wind HVAC", n: "Josh Engel", t: "Owner", city: "Wichita", st: "KS", tz: "CT", ph: "(316) 555-0136", s: "new", d: 2, h: null, tries: 0, techs: "6-15", plans: false, best: "Afternoon", lang: "en", ad: "Your logo on every thermostat", said: "", hist: [] },
    { id: 9,  c: "Summit Air Solutions", n: "Ana Gutierrez", t: "Operations manager", city: "Colorado Springs", st: "CO", tz: "MT", ph: "(719) 555-0190", s: "gatekeeper", d: 13, h: 75, tries: 3, techs: "16-30", plans: true, best: "Morning", lang: "en", ad: "Stop losing maintenance customers", said: "Send info, owner decides.", hist: ["Talked to Ana 3 days ago: owner Greg decides, email deck first", "Voicemail 7 days ago", "No answer 10 days ago"] },
    { id: 10, c: "Gulf Coast Cooling", n: "Terrence Boyd", t: "Owner", city: "Mobile", st: "AL", tz: "CT", ph: "(251) 555-0112", s: "voicemail", d: 6, h: 60, tries: 1, techs: "1-5", plans: true, best: "Morning", lang: "en", ad: "Your logo on every thermostat", said: "", hist: ["Voicemail 2 days ago"] },
    { id: 11, c: "Evergreen Climate Control", n: "Megan Holt", t: "Owner", city: "Tacoma", st: "WA", tz: "PT", ph: "(253) 555-0147", s: "callback", d: 15, h: 98, tries: 3, techs: "16-30", plans: false, best: "Midday", lang: "en", ad: "Stop losing maintenance customers", said: "Starting a maintenance plan this spring.", hist: ["Talked 4 days ago: busy season, call back Thursday", "Voicemail 9 days ago", "No answer 12 days ago"] },
    { id: 12, c: "Keystone Comfort Pros", n: "Dave Mancini", t: "Owner", city: "Harrisburg", st: "PA", tz: "ET", ph: "(717) 555-0183", s: "stale", d: 41, h: 500, tries: 3, techs: "6-15", plans: true, best: "Afternoon", lang: "en", ad: "Your logo on every thermostat", said: "", hist: ["Voicemail 21 days ago", "No answer 30 days ago", "No answer 38 days ago"] },
    { id: 13, c: "Rio Grande Air", n: "Jorge Salinas", t: "Owner", city: "McAllen", st: "TX", tz: "CT", ph: "(956) 555-0125", s: "new", d: 4, h: null, tries: 0, techs: "6-15", plans: true, best: "Afternoon", lang: "es", ad: "Anuncio en español", said: "Llámenme en la tarde.", hist: [] },
    { id: 14, c: "Twin Cities Furnace & Air", n: "Eric Lindqvist", t: "Owner", city: "St. Paul", st: "MN", tz: "CT", ph: "(651) 555-0158", s: "voicemail", d: 24, h: 180, tries: 2, techs: "31+", plans: true, best: "Morning", lang: "en", ad: "Stop losing maintenance customers", said: "", hist: ["Voicemail 7 days ago", "No answer 20 days ago"] },
    { id: 15, c: "Palmetto Air & Heat", n: "Charles Grant", t: "Owner", city: "Charleston", st: "SC", tz: "ET", ph: "(843) 555-0170", s: "gatekeeper", d: 27, h: 260, tries: 3, techs: "6-15", plans: false, best: "Afternoon", lang: "en", ad: "Your logo on every thermostat", said: "", hist: ["Talked to front desk 11 days ago: owner out until the 20th", "No answer 18 days ago", "Voicemail 25 days ago"] },
    { id: 16, c: "Valley Breeze HVAC", n: "Rosa Mendoza", t: "Owner", city: "Fresno", st: "CA", tz: "PT", ph: "(559) 555-0139", s: "voicemail", d: 10, h: 88, tries: 2, techs: "6-15", plans: true, best: "Morning", lang: "es", ad: "Anuncio en español", said: "", hist: ["Voicemail in Spanish 4 days ago", "No answer 8 days ago"] },
    { id: 17, c: "Great Lakes Heating Co.", n: "Paul Ostrowski", t: "Owner", city: "Grand Rapids", st: "MI", tz: "ET", ph: "(616) 555-0116", s: "stale", d: 55, h: 900, tries: 4, techs: "16-30", plans: true, best: "Morning", lang: "en", ad: "Stop losing maintenance customers", said: "", hist: ["Voicemail 37 days ago", "Voicemail 44 days ago", "No answer 50 days ago", "No answer 54 days ago"] },
    { id: 18, c: "Magnolia Mechanical", n: "Denise Carter", t: "Owner", city: "Jackson", st: "MS", tz: "CT", ph: "(601) 555-0144", s: "new", d: 18, h: null, tries: 0, techs: "1-5", plans: true, best: "Midday", lang: "en", ad: "Your logo on every thermostat", said: "", hist: [] },
    { id: 19, c: "Silver State Air", n: "Brian Kessler", t: "General manager", city: "Henderson", st: "NV", tz: "PT", ph: "(702) 555-0161", s: "voicemail", d: 7, h: 54, tries: 1, techs: "31+", plans: true, best: "Afternoon", lang: "en", ad: "Stop losing maintenance customers", said: "Have 3 locations.", hist: ["Voicemail 2 days ago"] },
    { id: 20, c: "Ozark Comfort Systems", n: "Wade Collins", t: "Owner", city: "Springfield", st: "MO", tz: "CT", ph: "(417) 555-0177", s: "stale", d: 35, h: 400, tries: 2, techs: "1-5", plans: false, best: "Morning", lang: "en", ad: "Your logo on every thermostat", said: "", hist: ["No answer 16 days ago", "Voicemail 30 days ago"] },
    { id: 21, c: "Coastal Carolina Air", n: "Tasha Morris", t: "Owner", city: "Wilmington", st: "NC", tz: "ET", ph: "(910) 555-0131", s: "callback", d: 21, h: 150, tries: 4, techs: "6-15", plans: true, best: "Afternoon", lang: "en", ad: "Stop losing maintenance customers", said: "", hist: ["Talked 6 days ago: liked the demo video, call to set a time", "Voicemail 10 days ago", "No answer 14 days ago", "No answer 19 days ago"] },
    { id: 22, c: "Sol y Aire Climate", n: "Gabriel Ortiz", t: "Owner", city: "Albuquerque", st: "NM", tz: "MT", ph: "(505) 555-0189", s: "voicemail", d: 12, h: 110, tries: 3, techs: "6-15", plans: false, best: "Midday", lang: "es", ad: "Anuncio en español", said: "", hist: ["Voicemail in Spanish 5 days ago", "No answer 8 days ago", "No answer 11 days ago"] },
    // Filtered out
    { id: 23, c: "Jessica R.", n: "Jessica Reyes", t: "Homeowner", city: "Plano", st: "TX", tz: "CT", ph: "(469) 555-0102", s: "dq", why: "Homeowner looking for a new thermostat, not a contractor", d: 6, h: 140, tries: 1, techs: "1-5", plans: false, best: "Evening", lang: "en", ad: "Your logo on every thermostat", said: "How much for one thermostat?", hist: ["Talked 6 days ago: homeowner, marked not a fit"] },
    { id: 24, c: "Mike's Handyman Services", n: "Mike Doran", t: "Owner", city: "Boise", st: "ID", tz: "MT", ph: "(208) 555-0108", s: "dq", why: "Handyman, doesn't install HVAC", d: 9, h: 190, tries: 1, techs: "1-5", plans: false, best: "Morning", lang: "en", ad: "Your logo on every thermostat", said: "", hist: ["Talked 8 days ago: no HVAC work, marked not a fit"] },
    { id: 25, c: "Granite State HVAC", n: "Nate Pelletier", t: "Owner", city: "Manchester", st: "NH", tz: "ET", ph: "(603) 555-0114", s: "voicemail", d: 4, h: 20, tries: 2, techs: "6-15", plans: true, best: "Morning", lang: "en", ad: "Stop losing maintenance customers", said: "", hist: ["Voicemail yesterday", "No answer 3 days ago"] },
    { id: 26, c: "Bluebonnet Air", n: "Carla Nguyen", t: "Owner", city: "Austin", st: "TX", tz: "CT", ph: "(512) 555-0193", s: "gatekeeper", d: 8, h: 30, tries: 2, techs: "16-30", plans: true, best: "Afternoon", lang: "en", ad: "Stop losing maintenance customers", said: "", hist: ["Talked to dispatcher yesterday: owner back Friday", "No answer 6 days ago"] },
    { id: 27, c: "Front Range Furnace", n: "Steve Novak", t: "Owner", city: "Denver", st: "CO", tz: "MT", ph: "(303) 555-0156", s: "booked", why: "Demo already booked for Thursday", d: 10, h: 72, tries: 3, techs: "16-30", plans: true, best: "Morning", lang: "en", ad: "Your logo on every thermostat", said: "", hist: ["Demo booked 3 days ago"] }
  ];

  var KEY = "wa-meta-leads-v1";
  var OUTCOMES = [
    { k: "na", label: "No answer" }, { k: "vm", label: "Left voicemail" }, { k: "gk", label: "Reached office" },
    { k: "cb", label: "Owner: call back" }, { k: "demo", label: "Booked demo" }, { k: "dq", label: "Not a fit" }
  ];

  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || { logs: {} }; } catch (e) { return { logs: {} }; } }
  function save(st) { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* storage blocked: works for this visit */ } }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  function localParts(tz, now) {
    var f = new Intl.DateTimeFormat("en-US", { timeZone: TZ[tz].zone, hour: "numeric", minute: "2-digit", weekday: "short", hour12: true });
    var p = {}; f.formatToParts(now).forEach(function (x) { p[x.type] = x.value; });
    var h24 = +new Intl.DateTimeFormat("en-US", { timeZone: TZ[tz].zone, hour: "numeric", hourCycle: "h23" }).format(now);
    var open = h24 >= 8 && h24 < 17 && p.weekday !== "Sat" && p.weekday !== "Sun";
    return { text: p.hour + ":" + p.minute + " " + p.dayPeriod, day: p.weekday, open: open };
  }

  function ago(h) {
    if (h == null) return "Never";
    if (h < 1) return "Just now";
    if (h < 48) return Math.round(h) + "h ago";
    return Math.round(h / 24) + "d ago";
  }

  // Apply logged demo touches on top of the base data.
  function current(st, now) {
    return LEADS.map(function (b) {
      var L = Object.assign({}, b, { hist: b.hist.slice() });
      var logs = st.logs[b.id] || [];
      logs.forEach(function (g) {
        var o = OUTCOMES.filter(function (x) { return x.k === g.k; })[0];
        L.tries += 1; L.hist.unshift(o.label + " (logged in demo)");
        if (g.k === "demo") { L.s = "booked"; L.why = "Demo booked in this demo"; }
        else if (g.k === "dq") { L.s = "dq"; L.why = "Marked not a fit in this demo"; }
        else if (g.k === "cb") L.s = "callback";
        else if (g.k === "gk") L.s = "gatekeeper";
        else if (L.s === "new") L.s = "voicemail";
      });
      if (logs.length) L.h = (now - logs[logs.length - 1].ts) / 3.6e6;
      if (L.s !== "dq" && L.s !== "booked" && L.d > 30) L.s = "stale";
      L.local = localParts(L.tz, now);
      L.recent = L.h != null && L.h < 48;
      L.score = score(L);
      return L;
    });
  }

  function score(L) {
    var parts = [];
    if (SEG[L.s]) parts.push([SEG[L.s].name, SEG[L.s].pts]);
    var f = L.d <= 7 ? 20 : L.d <= 14 ? 14 : L.d <= 30 ? 6 : 0;
    if (f) parts.push(["Form " + L.d + " days old", f]);
    parts.push([L.techs + " techs", TECH[L.techs]]);
    if (L.plans) parts.push(["Sells maintenance plans", 8]);
    if (L.local.open) parts.push(["Business hours there now", 10]);
    if (L.tries > 2) parts.push([L.tries + " attempts", -5 * (L.tries - 2)]);
    var total = parts.reduce(function (a, p) { return a + p[1]; }, 0);
    return { total: Math.max(0, Math.min(100, total)), parts: parts };
  }

  function opener(L) {
    var first = L.n.split(" ")[0];
    if (L.lang === "es") {
      if (L.s === "callback") return "Hola " + first + ", habla William. Quedamos en volver a hablar esta semana sobre los termostatos con su logo. ¿Tiene un par de minutos?";
      return "Hola " + first + ", habla William. Llenó nuestro formulario en Facebook sobre poner el logo de " + L.c + " en los termostatos que instalan. ¿Tiene dos minutos?";
    }
    if (L.s === "callback") return "Hey " + first + ", it's William. You asked me to call back about putting your logo on the thermostats you install. Still a good time?";
    if (L.s === "gatekeeper") return "Hi, it's William calling for the owner. Your team said this was a better time to catch them. It's about the form they filled out on Facebook.";
    if (L.s === "stale") return "Email first: \"" + first + ", you asked about branded thermostats a while back. Here's a 60-second video of how other shops use them. Worth a quick call?\"";
    return "Hey " + first + ", it's William. You filled out our form on Facebook about putting " + L.c + "'s logo on the thermostats you install. Got two minutes?";
  }

  window.waMetaLeads = function () {
    var app = document.getElementById("ml-app");
    if (!app || app.dataset.wired) return;
    app.dataset.wired = "1";
    var st = load(), ui = { seg: "all", tz: null, q: "", now: false, recent: false, open: null };
    var $ = function (id) { return document.getElementById(id); };

    $("ml-segrules").innerHTML = ORDER.map(function (k) {
      return '<div class="ml-segrule"><span class="ml-seg s-' + k + '">' + esc(SEG[k].name) + '</span><b>' + SEG[k].pts + ' pts</b><p>' + esc(SEG[k].rule) + "</p></div>";
    }).join("");

    function toast(msg) {
      var t = $("ml-toast"); t.textContent = msg; t.classList.add("on");
      clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove("on"); }, 2600);
    }

    function visible(all) {
      var q = ui.q.toLowerCase();
      return all.filter(function (L) {
        if (L.s === "dq" || L.s === "booked") return false;
        if (L.recent && !ui.recent) return false;
        if (ui.seg !== "all" && L.s !== ui.seg) return false;
        if (ui.tz && L.tz !== ui.tz) return false;
        if (ui.now && !L.local.open) return false;
        if (q && (L.c + " " + L.n + " " + L.city + " " + L.st).toLowerCase().indexOf(q) < 0) return false;
        return true;
      }).sort(function (a, b) { return b.score.total - a.score.total || a.d - b.d; });
    }

    function render() {
      var now = new Date(), all = current(st, now);
      var pool = all.filter(function (L) { return L.s !== "dq" && L.s !== "booked" && !L.recent; });
      var rows = visible(all);
      var callable = pool.filter(function (L) { return L.local.open; }).length;
      var cbs = pool.filter(function (L) { return L.s === "callback"; }).length;
      var touched = pool.filter(function (L) { return L.h != null; });
      var avg = touched.length ? Math.round(touched.reduce(function (a, L) { return a + L.h; }, 0) / touched.length / 24) : 0;
      var booked = all.filter(function (L) { return L.s === "booked"; }).length;

      $("ml-kpis").innerHTML = [
        ["On the list", pool.length, "untouched 48h+"],
        ["Callable now", callable, "8 AM to 5 PM their time"],
        ["Callbacks waiting", cbs, "owner asked for one"],
        ["Avg since last touch", avg + "d", "for leads already called"],
        ["Demos booked", booked, "off the list"]
      ].map(function (k) { return '<div class="ml-kpi"><span>' + k[0] + "</span><b>" + k[1] + "</b><small>" + k[2] + "</small></div>"; }).join("");

      $("ml-tz").innerHTML = Object.keys(TZ).map(function (k) {
        var p = localParts(k, now), n = pool.filter(function (L) { return L.tz === k; }).length;
        return '<button type="button" data-tz="' + k + '" aria-pressed="' + (ui.tz === k) + '" class="' + (p.open ? "open" : "") + '"><i></i><b>' + TZ[k].label + "</b><span>" + p.text + " · " + n + " leads</span></button>";
      }).join("");

      var counts = { all: pool.length };
      pool.forEach(function (L) { counts[L.s] = (counts[L.s] || 0) + 1; });
      $("ml-segs").innerHTML = ["all"].concat(ORDER).map(function (k) {
        return '<button type="button" data-seg="' + k + '" aria-pressed="' + (ui.seg === k) + '">' + (k === "all" ? "All" : esc(SEG[k].name)) + " <em>" + (counts[k] || 0) + "</em></button>";
      }).join("");

      var list = $("ml-list");
      if (!rows.length) {
        list.innerHTML = '<div class="ml-empty">No leads match. ' + (ui.now ? "It may be after hours in every time zone right now. Turn off Callable now to see the full list." : "Try clearing a filter.") + "</div>";
      } else {
        list.innerHTML = '<div class="ml-row ml-th" aria-hidden="true"><span>#</span><span>Score</span><span>Lead</span><span>Segment</span><span>Their time</span><span>Form</span><span>Last touch</span></div>' +
          rows.map(function (L, i) { return row(L, i + 1); }).join("");
      }

      var out = all.filter(function (L) { return L.s === "dq" || L.s === "booked" || L.recent; });
      $("ml-out").querySelector("summary").textContent = "Filtered out (" + out.length + ")";
      $("ml-out").querySelector("div").innerHTML = out.map(function (L) {
        var why = L.why || "Touched " + ago(L.h) + ", back on the list in " + Math.max(1, Math.round(48 - L.h)) + "h";
        return '<p><b>' + esc(L.c) + "</b> " + esc(why) + "</p>";
      }).join("");
    }

    function row(L, rank) {
      var open = ui.open === L.id, sc = L.score.total;
      var h = '<div class="ml-row' + (open ? " is-open" : "") + (L.recent ? " is-recent" : "") + '" role="listitem">' +
        '<button type="button" class="ml-sum" data-id="' + L.id + '" aria-expanded="' + open + '">' +
        '<span class="ml-rank">' + rank + "</span>" +
        '<span class="ml-score"><b>' + sc + '</b><i style="--w:' + sc + '%"></i></span>' +
        '<span class="ml-lead"><b>' + esc(L.c) + "</b><small>" + esc(L.n) + " · " + esc(L.t) + " · " + esc(L.city) + ", " + L.st + (L.lang === "es" ? ' <em class="ml-es">ES</em>' : "") + "</small></span>" +
        '<span><span class="ml-seg s-' + L.s + '">' + esc(SEG[L.s].name) + "</span></span>" +
        '<span class="ml-time' + (L.local.open ? " open" : "") + '"><i></i>' + L.local.text + " " + L.tz + "</span>" +
        "<span>" + L.d + "d ago</span>" +
        "<span>" + ago(L.h) + (L.tries ? " · " + L.tries + (L.tries === 1 ? " try" : " tries") : "") + "</span>" +
        "</button>";
      if (open) {
        h += '<div class="ml-detail">' +
          '<div><h4>Form answers</h4><dl>' +
          "<dt>Ad</dt><dd>" + esc(L.ad) + "</dd>" +
          "<dt>Techs</dt><dd>" + L.techs + "</dd>" +
          "<dt>Maintenance plans</dt><dd>" + (L.plans ? "Yes" : "No") + "</dd>" +
          "<dt>Best time</dt><dd>" + L.best + "</dd>" +
          "<dt>Phone</dt><dd>" + L.ph + "</dd>" +
          (L.said ? "<dt>Comment</dt><dd>&ldquo;" + esc(L.said) + "&rdquo;</dd>" : "") +
          "</dl></div>" +
          "<div><h4>History</h4>" + (L.hist.length ? "<ul>" + L.hist.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : '<p class="ml-muted">No activity. Form came in ' + L.d + " days ago and nobody called.</p>") +
          "<h4>Score: " + L.score.total + "</h4><ul class=\"ml-pts\">" + L.score.parts.map(function (p) { return "<li><span>" + esc(p[0]) + "</span><b>" + (p[1] > 0 ? "+" : "") + p[1] + "</b></li>"; }).join("") + "</ul></div>" +
          '<div><h4>Opener' + (L.lang === "es" ? " (Spanish)" : "") + "</h4><p class=\"ml-open\">" + esc(opener(L)) + "</p>" +
          "<h4>Log a touch</h4><div class=\"ml-log\">" + OUTCOMES.map(function (o) { return '<button type="button" class="btn" data-log="' + o.k + '" data-id="' + L.id + '">' + o.label + "</button>"; }).join("") + "</div></div>" +
          "</div>";
      }
      return h + "</div>";
    }

    app.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.seg) { ui.seg = b.dataset.seg; ui.open = null; }
      else if (b.dataset.tz) { ui.tz = ui.tz === b.dataset.tz ? null : b.dataset.tz; ui.open = null; }
      else if (b.dataset.log) {
        var id = +b.dataset.id, k = b.dataset.log, L = LEADS.filter(function (x) { return x.id === id; })[0];
        (st.logs[id] = st.logs[id] || []).push({ k: k, ts: Date.now() });
        save(st); ui.open = null;
        toast(k === "demo" ? "Demo booked with " + L.c + ". Off the list." : k === "dq" ? L.c + " marked not a fit." : "Logged. " + L.c + " drops off for 48 hours.");
      }
      else if (b.dataset.id) { var i = +b.dataset.id; ui.open = ui.open === i ? null : i; }
      else return;
      render();
    });
    $("ml-q").addEventListener("input", function (e) { ui.q = e.target.value; render(); });
    $("ml-now").addEventListener("change", function (e) { ui.now = e.target.checked; render(); });
    $("ml-recent").addEventListener("change", function (e) { ui.recent = e.target.checked; render(); });
    $("ml-reset").addEventListener("click", function () { st = { logs: {} }; save(st); ui.open = null; render(); toast("Demo reset."); });
    $("ml-export").addEventListener("click", function () {
      var rows = visible(current(st, new Date()));
      var cols = [["Rank"], ["Score"], ["Company"], ["Contact"], ["Title"], ["Phone"], ["City"], ["State"], ["Time zone"], ["Segment"], ["Form age (days)"], ["Last touch"], ["Tries"], ["Language"]];
      var csv = [cols.map(function (c) { return c[0]; }).join(",")].concat(rows.map(function (L, i) {
        return [i + 1, L.score.total, L.c, L.n, L.t, L.ph, L.city, L.st, L.tz, SEG[L.s].name, L.d, ago(L.h), L.tries, L.lang === "es" ? "Spanish" : "English"]
          .map(function (v) { v = String(v); return /[",]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(",");
      })).join("\n");
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
      a.download = "meta-re-engage-list-demo.csv"; document.body.appendChild(a); a.click(); a.remove();
      toast("Exported " + rows.length + " leads in call order.");
    });

    render();
    clearInterval(window.waMetaTick);
    window.waMetaTick = setInterval(function () { if (document.body.contains(app)) render(); else clearInterval(window.waMetaTick); }, 60000);
  };
})();
