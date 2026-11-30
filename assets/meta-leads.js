// Meta lead re-engage list demo (/portfolio/meta-leads/). Mirrors the layout of the real list.
// All companies, contacts, reps and numbers are made up. Runs from waInitPage() so it survives page swaps.
(function () {
  var BK = { dq: "DQ'd / given up", stall: "Stalled deal", lead: "Worked lead, no deal", nocomp: "Contact only" };
  var BKD = { dq: "Start here", stall: "Check with owner first", lead: "Called, never converted", nocomp: "No company record" };
  var BKR = {
    dq: "The Meta deal was marked DQ or closed lost and nobody went back. A new rep and a new month is often all it takes.",
    stall: "A demo or follow-up happened, then it went quiet. Ask the owner before calling so we don't step on a deal.",
    lead: "The form came in and got called, but it never turned into a demo. The biggest group, and the one to grind.",
    nocomp: "A Meta contact with no company record attached. Associate one in HubSpot when you work it."
  };
  var TZS = ["Eastern", "Central", "Mountain", "Pacific", "Unknown"];
  var TZO = { Eastern: 0, Central: 1, Mountain: 2, Pacific: 3, Unknown: 4 };
  var REV = [["3", "$3M+"], ["2", "$2M–$3M"], ["1", "$1M–$2M"], ["0", "Under $1M"], ["u", "Not listed"]];
  var REVL = { "3": "$3M+", "2": "$2M–$3M", "1": "$1M–$2M", "0": "Under $1M", u: "Not listed" };
  var F = "Lead - Submission Form Complete";

  // sec: bucket, rev: highest band, own: company owner, inactive: unowned or rep no longer active,
  // t: times contacted, days: days since last touch (null = never)
  var ROWS = [
    { sec: "dq", name: "Desert Peak Heating & Air", city: "Mesa", st: "AZ", tz: "Mountain", rev: "3", own: "Former rep", inactive: true, t: 38, days: 31, phone: "(480) 555-0142", contacts: [["Rick Alvarado", "3"]], deals: [["Desert Peak - Meta", "DQ"]], note: "DQ'd for timing. Said to try again after summer." },
    { sec: "dq", name: "Cardinal Climate Services", city: "Columbus", st: "OH", tz: "Eastern", rev: "2", own: "No owner", inactive: true, t: 22, days: 47, phone: "(614) 555-0163", contacts: [["Tom Kowalski", "2"], ["Beth Kowalski", "1"]], deals: [["Cardinal Climate - Meta", "Closed Lost"]], note: "" },
    { sec: "dq", name: "Twin Cities Furnace & Air", city: "St. Paul", st: "MN", tz: "Central", rev: "3", own: "Former rep", inactive: true, t: 41, days: 64, phone: "(651) 555-0158", contacts: [["Eric Lindqvist", "3"]], deals: [["Twin Cities F&A - Meta", "DQ"]], note: "" },
    { sec: "stall", name: "Lone Star Comfort Co.", city: "San Antonio", st: "TX", tz: "Central", rev: "3", own: "Jordan P.", inactive: false, t: 27, days: 12, phone: "(210) 555-0187", contacts: [["Dana Whitfield", "3"]], deals: [["Lone Star Comfort - Meta", "Demo Meeting Completed"]], note: "" },
    { sec: "stall", name: "Evergreen Climate Control", city: "Tacoma", st: "WA", tz: "Pacific", rev: "2", own: "Former rep", inactive: true, t: 19, days: 26, phone: "(253) 555-0147", contacts: [["Megan Holt", "2"]], deals: [["Evergreen Climate - Meta", "Demo Meeting Missed"]], note: "" },
    { sec: "stall", name: "Blue Ridge Mechanical", city: "Asheville", st: "NC", tz: "Eastern", rev: "3", own: "Alyssa K.", inactive: false, t: 33, days: 9, phone: "(828) 555-0151", contacts: [["Sarah Pruitt", "3"]], deals: [["Blue Ridge Mech - Meta", "Follow Up Scheduled"]], note: "" },
    { sec: "stall", name: "Summit Air Solutions", city: "Colorado Springs", st: "CO", tz: "Mountain", rev: "1", own: "No owner", inactive: true, t: 15, days: 38, phone: "(719) 555-0190", contacts: [["Greg Novak", "1"], ["Ana Gutierrez", "1"]], deals: [["Summit Air - Meta", "Demo Booked/Scheduled"]], note: "Demo date passed with nothing logged." },
    { sec: "stall", name: "Palmetto Air & Heat", city: "Charleston", st: "SC", tz: "Eastern", rev: "2", own: "Former rep", inactive: true, t: 24, days: 52, phone: "", contacts: [["Charles Grant", "2"]], deals: [["Palmetto Air - Meta", "Follow Up Meeting Missed"]], note: "" },
    { sec: "lead", name: "Bayside Air Pros", city: "Tampa", st: "FL", tz: "Eastern", rev: "1", own: "Former rep", inactive: true, t: 11, days: 19, phone: "(813) 555-0119", contacts: [["Marcus Lee", "1"]], deals: [["Bayside Air - Meta", F]], note: "" },
    { sec: "lead", name: "Prairie Wind HVAC", city: "Wichita", st: "KS", tz: "Central", rev: "1", own: "No owner", inactive: true, t: 6, days: 23, phone: "(316) 555-0136", contacts: [["Josh Engel", "1"]], deals: [["Prairie Wind - Meta", F]], note: "" },
    { sec: "lead", name: "Gulf Coast Cooling", city: "Mobile", st: "AL", tz: "Central", rev: "2", own: "Former rep", inactive: true, t: 9, days: 30, phone: "(251) 555-0112", contacts: [["Terrence Boyd", "2"]], deals: [["Gulf Coast Cooling - Meta", F]], note: "" },
    { sec: "lead", name: "Keystone Comfort Pros", city: "Harrisburg", st: "PA", tz: "Eastern", rev: "3", own: "Marco D.", inactive: false, t: 14, days: 6, phone: "(717) 555-0183", contacts: [["Dave Mancini", "3"]], deals: [["Keystone Comfort - Meta", F]], note: "" },
    { sec: "lead", name: "Silver State Air", city: "Henderson", st: "NV", tz: "Pacific", rev: "3", own: "Former rep", inactive: true, t: 17, days: 44, phone: "(702) 555-0161", contacts: [["Brian Kessler", "3"]], deals: [["Silver State Air - Meta", F]], note: "Three locations." },
    { sec: "lead", name: "Great Lakes Heating Co.", city: "Grand Rapids", st: "MI", tz: "Eastern", rev: "1", own: "No owner", inactive: true, t: 8, days: 57, phone: "(616) 555-0116", contacts: [["Paul Ostrowski", "1"]], deals: [["Great Lakes Heating - Meta", F]], note: "" },
    { sec: "lead", name: "Magnolia Mechanical", city: "Jackson", st: "MS", tz: "Central", rev: "1", own: "Former rep", inactive: true, t: 5, days: 15, phone: "", contacts: [["Denise Carter", "1"]], deals: [["Magnolia Mech - Meta", F]], note: "" },
    { sec: "lead", name: "Rio Grande Air", city: "McAllen", st: "TX", tz: "Central", rev: "2", own: "Jordan P.", inactive: false, t: 12, days: 4, phone: "(956) 555-0125", contacts: [["Jorge Salinas", "2"]], deals: [["Rio Grande Air - Meta", F]], note: "Prefers Spanish." },
    { sec: "lead", name: "Coastal Carolina Air", city: "Wilmington", st: "NC", tz: "Eastern", rev: "1", own: "Former rep", inactive: true, t: 10, days: 35, phone: "(910) 555-0131", contacts: [["Tasha Morris", "1"]], deals: [["Coastal Carolina Air - Meta", F]], note: "" },
    { sec: "lead", name: "Valley Breeze HVAC", city: "Fresno", st: "CA", tz: "Pacific", rev: "1", own: "No owner", inactive: true, t: 4, days: 21, phone: "(559) 555-0139", contacts: [["Rosa Mendoza", "1"]], deals: [["Valley Breeze - Meta", F]], note: "" },
    { sec: "lead", name: "Hometown Comfort Group", city: "", st: "", tz: "Unknown", rev: "3", own: "Former rep", inactive: true, t: 7, days: 28, phone: "", contacts: [["Kevin Shaw", "3"], ["Lisa Shaw", "2"]], deals: [["Hometown Comfort - Meta", F]], note: "" },
    { sec: "lead", name: "Ozark Comfort Systems", city: "Springfield", st: "MO", tz: "Central", rev: "1", own: "Alyssa K.", inactive: false, t: 13, days: 8, phone: "(417) 555-0177", contacts: [["Wade Collins", "1"]], deals: [["Ozark Comfort - Meta", F]], note: "" },
    { sec: "lead", name: "Granite State HVAC", city: "Manchester", st: "NH", tz: "Eastern", rev: "2", own: "Former rep", inactive: true, t: 3, days: null, phone: "(603) 555-0114", contacts: [["Nate Pelletier", "2"]], deals: [["Granite State HVAC - Meta", F]], note: "" },
    { sec: "nocomp", name: "Luis Hernández", city: "El Paso", st: "TX", tz: "Mountain", rev: "2", own: "No owner", inactive: true, t: null, days: null, phone: "(915) 555-0174", contacts: [["Luis Hernández", "2"]], deals: [], note: "" },
    { sec: "nocomp", name: "Carla Nguyen", city: "Austin", st: "TX", tz: "Central", rev: "1", own: "No owner", inactive: true, t: null, days: null, phone: "(512) 555-0193", contacts: [["Carla Nguyen", "1"]], deals: [["Nguyen HVAC - Meta", F]], note: "" },
    { sec: "nocomp", name: "Gabriel Ortiz", city: "", st: "", tz: "Unknown", rev: "3", own: "No owner", inactive: true, t: null, days: null, phone: "", contacts: [["Gabriel Ortiz", "3"]], deals: [], note: "" }
  ];
  ROWS.forEach(function (r) { r.tzorder = TZO[r.tz]; r.co = r.sec !== "nocomp"; });

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function lastDate(days) {
    if (days == null) return "Never";
    var d = new Date(Date.now() - days * 864e5);
    return (d.getMonth() + 1) + "/" + d.getDate();
  }

  window.waMetaLeads = function () {
    var app = document.getElementById("ml-app");
    if (!app || app.dataset.wired) return;
    app.dataset.wired = "1";
    var $ = function (id) { return document.getElementById(id); };
    var st = { b: {}, tz: {}, rev: {}, q: "", fu: false, fp: false, sk: "days", dir: -1 };
    function size(o) { return Object.keys(o).length; }

    $("ml-bkrules").innerHTML = Object.keys(BK).map(function (k) {
      return '<div class="ml-segrule"><span class="ml-tag ' + k + '">' + esc(BK[k]) + "</span><b>" + esc(BKD[k]) + "</b><p>" + esc(BKR[k]) + "</p></div>";
    }).join("");

    function passes(r, skip) {
      if (skip !== "b" && size(st.b) && !st.b[r.sec]) return false;
      if (skip !== "tz" && size(st.tz) && !st.tz[r.tz]) return false;
      if (skip !== "rev" && size(st.rev) && !st.rev[r.rev]) return false;
      if (st.fu && !r.inactive) return false;
      if (st.fp && !r.phone) return false;
      if (st.q) {
        var h = (r.name + " " + r.own + " " + r.city + " " + r.st + " " + r.note + " " + r.contacts.map(function (c) { return c[0]; }).join(" ")).toLowerCase();
        if (h.indexOf(st.q) < 0) return false;
      }
      return true;
    }

    function chips(el, items, key) {
      el.innerHTML = items.map(function (it) {
        var v = it[0], n = ROWS.filter(function (r) { return passes(r, key) && (key === "b" ? r.sec : key === "tz" ? r.tz : r.rev) === v; }).length;
        return '<button class="ml-chip" type="button" aria-pressed="' + !!st[key][v] + '" data-key="' + key + '" data-v="' + v + '">' + esc(it[1]) + "<i>" + n + "</i></button>";
      }).join("");
    }

    function row(x) {
      var loc = [x.city, x.st].filter(Boolean).join(", ") || "—";
      var cl = x.contacts.map(function (c) { return '<span class="ml-lk"><u>' + esc(c[0]) + "</u><em>" + REVL[c[1]] + "</em></span>"; }).join("");
      var dl = x.deals.length ? x.deals.map(function (d) { return '<span class="ml-lk"><u>' + esc(d[0]) + "</u><em>" + esc(d[1]) + "</em></span>"; }).join("") : '<span class="ml-lk"><em>No Meta deal on file</em></span>';
      var stale = x.days == null || x.days >= 21;
      return '<div class="ml-row" role="row">' +
        '<div class="ml-name"><span class="ml-tag b-' + x.sec + '">' + BK[x.sec] + "</span>" +
        (x.co ? '<u class="ml-co">' + esc(x.name) + "</u>" : '<span class="ml-co plain">' + esc(x.name) + '</span><span class="ml-note">No company record. Associate one when you work it.</span>') +
        '<div class="ml-links"><span class="ml-lbl">Contact</span>' + cl + "</div>" +
        '<div class="ml-links"><span class="ml-lbl">Meta deal</span>' + dl + "</div>" +
        (x.note && x.co ? '<span class="ml-note">' + esc(x.note) + "</span>" : "") + "</div>" +
        '<div class="ml-cell"><span class="ml-k">Location</span><span class="ml-v">' + esc(loc) + "<small>" + x.tz + "</small></span></div>" +
        '<div class="ml-cell"><span class="ml-k">Revenue</span><span class="ml-v' + (x.rev === "3" ? " rev3" : "") + '">' + REVL[x.rev] + "<small>from contact</small></span></div>" +
        '<div class="ml-cell"><span class="ml-k">Owner</span><span class="ml-v' + (x.inactive ? " own-none" : "") + '">' + esc(x.own) + "<small>" + (x.t != null ? x.t + " touches" : "") + "</small></span></div>" +
        '<div class="ml-cell"><span class="ml-k">Last touch</span><span class="ml-v mono' + (stale ? " stale" : "") + '">' + lastDate(x.days) + "<small>" + (x.days != null ? x.days + " days ago" : "no contact logged") + "</small></span></div>" +
        '<div class="ml-cell"><span class="ml-k">Phone</span>' + (x.phone ? '<span class="ml-v ml-phone mono"><span>' + x.phone + '</span><button class="ml-copy" type="button" data-p="' + x.phone + '">Copy</button></span>' : '<span class="ml-v own-none">Not on file</span>') + "</div>" +
        "</div>";
    }

    function render() {
      $("ml-sums").innerHTML = Object.keys(BK).map(function (k) {
        var only = size(st.b) === 1 && st.b[k];
        return '<button class="ml-sum b-' + k + '" type="button" data-b="' + k + '" aria-pressed="' + !!only + '"><b>' + ROWS.filter(function (r) { return r.sec === k; }).length + "</b><span>" + BK[k] + "</span><small>" + BKD[k] + "</small></button>";
      }).join("");
      chips($("ml-fb"), Object.keys(BK).map(function (k) { return [k, BK[k]]; }), "b");
      chips($("ml-ftz"), TZS.map(function (t) { return [t, t]; }), "tz");
      chips($("ml-frev"), REV.filter(function (r) { return ROWS.some(function (x) { return x.rev === r[0]; }); }), "rev");
      var k = st.sk, rows = ROWS.filter(function (x) { return passes(x); });
      rows.sort(function (a, b) {
        var A = a[k], B = b[k];
        if (k === "days") { A = A == null ? 9999 : A; B = B == null ? 9999 : B; }
        if (k === "rev") { A = "u0123".indexOf(A); B = "u0123".indexOf(B); }
        if (typeof A === "string") { A = A.toLowerCase(); B = B.toLowerCase(); }
        return (A > B ? 1 : A < B ? -1 : 0) * st.dir;
      });
      app.querySelectorAll(".ml-th button").forEach(function (b) { if (b.dataset.k === k) b.dataset.dir = st.dir > 0 ? "↑" : "↓"; else delete b.dataset.dir; });
      $("ml-count").textContent = rows.length + " of " + ROWS.length;
      $("ml-rows").innerHTML = rows.length ? rows.map(row).join("") : '<div class="ml-empty">No accounts match these filters. Clear a filter to see more.</div>';
    }

    app.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.b) { var k = b.dataset.b, only = size(st.b) === 1 && st.b[k]; st.b = {}; if (!only) st.b[k] = 1; }
      else if (b.dataset.key) { var o = st[b.dataset.key], v = b.dataset.v; if (o[v]) delete o[v]; else o[v] = 1; }
      else if (b.dataset.k) { if (st.sk === b.dataset.k) st.dir *= -1; else { st.sk = b.dataset.k; st.dir = (st.sk === "days" || st.sk === "rev") ? -1 : 1; } }
      else if (b.dataset.p) {
        var p = b.dataset.p;
        (navigator.clipboard ? navigator.clipboard.writeText(p) : Promise.reject()).then(function () { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy"; }, 1200); }).catch(function () { /* clipboard blocked */ });
        return;
      }
      else if (b.id === "ml-clear") { st.b = {}; st.tz = {}; st.rev = {}; st.q = ""; st.fu = st.fp = false; $("ml-q").value = ""; $("ml-fu").checked = $("ml-fp").checked = false; }
      else return;
      render();
    });
    $("ml-q").addEventListener("input", function (e) { st.q = e.target.value.trim().toLowerCase(); render(); });
    $("ml-fu").addEventListener("change", function (e) { st.fu = e.target.checked; render(); });
    $("ml-fp").addEventListener("change", function (e) { st.fp = e.target.checked; render(); });
    render();
  };
})();
