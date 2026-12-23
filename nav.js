/* Loiter Point — global navigation + footer.
   Self-injecting: adds a hamburger + full-screen jump menu on phones (<=768px),
   renders one canonical nav bar (see TOPNAV) on every page, and renders one
   canonical footer (see FOOTER) at the bottom of every page.
   Load once per page with:  <script src="/nav.js" defer></script>
   Uses the site's existing CSS variables, so it inherits the dark/lime theme.
   Build marker: nav-2026-07-20c (TOPNAV bar + FOOTER + back-to-top + site-map filter). */
(function () {
  // Canonical desktop nav, rendered identically on every page. Before this,
  // the site had 25 different nav variants — category lists on 11 pages, bare
  // back-links on ~50 articles ("← All reviews", "← back to reviews", and 16
  // other wordings), a lone wordmark on deals.html, nothing at all on 30.
  // Edit this array to change the nav sitewide.
  var TOPNAV = [
    { label: "Home", href: "/" },
    { label: "Buying Notes", href: "/deals.html" },
    { label: "Buyer Guides", href: "/guides/" },
    { label: "Categories", href: "/site-map.html" }
  ];

  // Canonical footer, rendered identically on every page (existing and future).
  // nav.js owns the footer outright: each page's own <footer> is removed and
  // replaced with this one, so it can never drift. Edit these arrays to change
  // the footer sitewide. Keep "Popular Guides" pointed at evergreen guides so it
  // does not go stale as new articles are added.
  var FOOTER = {
    tagline: "Independent tech coverage based on published testing and owner reports. No sponsored reviews, no brand deals on our scores.",
    guides: [
      { label: "Best Drones for Beginners", href: "/articles/best-drones-for-beginners.html" },
      { label: "Best Wireless Earbuds Under $100", href: "/articles/best-wireless-earbuds-under-100.html" },
      { label: "Best Robot Vacuums", href: "/articles/best-robot-vacuums-2024.html" },
      { label: "Best Smart Bulbs", href: "/articles/best-smart-bulbs.html" },
      { label: "Best Portable Power Stations", href: "/articles/best-portable-power-stations.html" }
    ],
    site: [
      { label: "About", href: "/about.html" },
      { label: "How We Score", href: "/methodology.html" },
      { label: "Affiliate Disclosure", href: "/affiliate-disclosure.html" },
      { label: "Privacy Policy", href: "/privacy-policy.html" },
      { label: "Terms of Service", href: "/terms.html" }
    ],
    copyright: "© 2026 Loiter Point. All rights reserved.",
    disclosure: "As an Amazon Associate I earn from qualifying purchases. Loiter Point participates in the Amazon Associates program and other affiliate programs. We may earn a commission when you click through and purchase — at no extra cost to you. Affiliate relationships never influence our review scores or editorial decisions."
  };

  // Buyer guides — SINGLE SOURCE OF TRUTH. nav.js renders these into the site
  // map's Buyer Guides section AND counts them in the home hero stat, so the two
  // always agree. Add or remove a guide here (one place) and both update.
  //
  // Per-entry fields:
  //   href/label/icon — hand-maintained.
  //   blurb           — hand-written, one line, shown on the /guides/ cards.
  //   picks/price     — DERIVED. surface_articles.py recomputes both from each
  //                     guide's own markup (.card blocks and .price tags) on
  //                     every run, so they cannot go stale. Don't hand-edit them;
  //                     a guide with no $ figures in its .price tags gets "".
  var GUIDES = [
    { href: "/guides/best-content-creator-gear.html", label: "The Best Content Creator & Streaming Gear (2026)", icon: "🎥", picks: 4, price: "$99–$379", blurb: "Camera, mic and monitoring picks for a full streaming rig." },
    { href: "/guides/best-dorm-room-tech.html", label: "The Best Dorm Room Tech for 2026", icon: "🎓", picks: 7, price: "$33–$100", blurb: "Earbuds, power, streaming and lighting that fit a dorm budget." },
    { href: "/guides/best-drones.html", label: "The Best Drones for 2026", icon: "🚁", picks: 6, price: "$199–$1,099", blurb: "Beginner to pro, plus the FAA Remote ID rules before you fly." },
    { href: "/guides/best-headphones-and-earbuds.html", label: "The Best Headphones & Earbuds (2026)", icon: "🎧", picks: 4, price: "$100–$450", blurb: "Flagship noise cancelling down to honest sub-$100 earbuds." },
    { href: "/guides/best-home-cleaning-tech.html", label: "The Best Home Cleaning Tech (2026)", icon: "🧹", picks: 5, price: "", blurb: "Robot vacs, a car vacuum and air purifiers that earn their price." },
    { href: "/guides/best-home-climate-tech.html", label: "The Best Home Climate Tech (2026)", icon: "🌡️", picks: 4, price: "$180–$500", blurb: "Portable AC, dehumidifier, purifier and thermostat picks." },
    { href: "/guides/best-home-entertainment-tech.html", label: "The Best Home Entertainment Tech (2026)", icon: "📺", picks: 4, price: "$79–$1,999", blurb: "A streaming device, soundbar, speaker and headphones that fit together." },
    { href: "/guides/best-home-networking-gear.html", label: "The Best Home Networking Gear (2026)", icon: "📶", picks: 4, price: "$150–$700", blurb: "Routers and mesh systems, plus what depends on getting them right." },
    { href: "/guides/best-home-office-gear.html", label: "The Best Home Office Tech (2026)", icon: "🖥️", picks: 6, price: "$33–$695", blurb: "Desk, keyboard, audio and power for a room you work in daily." },
    { href: "/guides/best-home-security-tech.html", label: "The Best Home Security Tech (2026)", icon: "🔒", picks: 4, price: "$50–$400", blurb: "Doorbell, cameras and lighting, built around subscription-free local storage." },
    { href: "/guides/best-kitchen-tech.html", label: "The Best Kitchen Tech (2026)", icon: "🍳", picks: 2, price: "$130–$150", blurb: "The air fryer and sous vide worth countertop space." },
    { href: "/guides/best-pc-gaming-gear.html", label: "The Best PC Gaming Gear (2026)", icon: "🎮", picks: 6, price: "$99–$899", blurb: "Monitor, headset, mouse, keyboard and storage, chosen for latency." },
    { href: "/guides/best-smart-home-tech.html", label: "The Best Smart Home Tech (2026)", icon: "💡", picks: 6, price: "$50–$999", blurb: "Bulbs, hub, network and vacuum — a starter kit that works together." },
    { href: "/guides/best-tech-under-100.html", label: "The Best Tech Under $100 (2026)", icon: "💵", picks: 6, price: "$33–$100", blurb: "Six categories where under $100 buys something genuinely good." },
    { href: "/guides/best-travel-tech.html", label: "The Best Travel Tech (2026)", icon: "✈️", picks: 6, price: "$33–$249", blurb: "E-reader, tablet, headphones and power that survive a long haul." }
  ];

  var css = [
    "#lpBurger{display:none;position:fixed;top:11px;right:14px;z-index:1000;width:40px;height:40px;align-items:center;justify-content:center;background:var(--surface,#141418);border:1px solid var(--border,#26262e);border-radius:8px;color:var(--text,#e2e2e8);cursor:pointer;padding:0;}",
    "#lpBurger svg{width:20px;height:20px;}",
    // Wide comparison tables were overflowing the page on phones, which pushed
    // the fixed hamburger off-screen to the right. Let any table scroll inside
    // its own box instead of stretching the page wider than the screen.
    "table{display:block;overflow-x:auto;max-width:100%;-webkit-overflow-scrolling:touch;}",
    "#lpMenu{display:none;position:fixed;inset:0;z-index:1001;background:rgba(12,12,14,0.985);overflow-y:auto;font-family:'Inter',sans-serif;}",
    "#lpMenu.open{display:block;}",
    "#lpMenu .lp-top{display:flex;align-items:center;justify-content:space-between;padding:13px 16px;border-bottom:1px solid var(--border,#26262e);}",
    "#lpMenu .lp-logo{display:flex;align-items:center;gap:8px;font-weight:800;font-size:15px;color:var(--text,#e2e2e8);}",
    "#lpMenu .lp-logo i{width:24px;height:24px;background:var(--accent,#e8ff47);color:#000;border-radius:6px;display:flex;align-items:center;justify-content:center;font-style:normal;}",
    "#lpMenu .lp-logo b{color:var(--accent,#e8ff47);font-weight:800;}",
    "#lpMenu .lp-x{background:transparent;border:1px solid var(--border,#26262e);border-radius:8px;width:38px;height:38px;color:var(--text,#e2e2e8);font-size:19px;line-height:1;cursor:pointer;}",
    "#lpMenu .lp-body{padding:6px 16px 44px;}",
    "#lpMenu a.lp-row{display:flex;align-items:center;gap:12px;padding:15px 4px;border-bottom:1px solid var(--border,#26262e);font-size:16px;font-weight:600;color:var(--text,#e2e2e8);text-decoration:none;}",
    "#lpMenu a.lp-row .ic{font-size:18px;}",
    "#lpMenu a.lp-row .ct{margin-left:auto;font-family:var(--mono,monospace);font-size:12px;color:var(--muted,#7a7a8a);}",
    "#lpMenu a.lp-cta{display:block;text-align:center;margin-top:18px;background:var(--accent,#e8ff47);color:#000;font-weight:700;padding:14px;border-radius:8px;font-size:15px;text-decoration:none;}",
    "@media(max-width:768px){#lpBurger{display:flex;}}",
    ".lp-acct{color:#0c0c0e;background:var(--accent,#e8ff47);font-size:0.8rem;font-weight:700;padding:5px 12px;border-radius:5px;line-height:1.4;}",
    ".lp-acct:hover{opacity:0.88;}",
    ".lp-navlinks-fallback{display:flex;align-items:center;gap:10px;}",
    "#lpSynthNav{display:flex;align-items:center;justify-content:space-between;padding:1rem 2rem;border-bottom:1px solid var(--border,#26262e);position:sticky;top:0;background:rgba(12,12,14,0.97);z-index:100;font-family:'Inter',sans-serif;}",
    "#lpSynthNav .lp-mark{display:flex;align-items:center;gap:0.6rem;font-size:1rem;font-weight:800;color:var(--text,#e2e2e8);text-decoration:none;letter-spacing:-0.02em;}",
    "#lpSynthNav .lp-mark i{width:28px;height:28px;background:var(--accent,#e8ff47);color:#000;border-radius:6px;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:0.9rem;}",
    "#lpSynthNav .lp-mark b{color:var(--accent,#e8ff47);font-weight:800;}",
    "#lpSynthNav .lp-right{display:flex;align-items:center;gap:1.6rem;}",
    "#lpSynthNav .lp-right a.lp-top{color:var(--muted,#7a7a8a);font-size:0.875rem;font-weight:500;text-decoration:none;transition:color .15s;}",
    "#lpSynthNav .lp-right a.lp-top:hover{color:var(--text,#e2e2e8);}",
    "@media(max-width:900px){#lpSynthNav .lp-right a.lp-top{display:none;}}",
    "@media(max-width:768px){#lpSynthNav{padding:1rem 1.25rem;}}",
    // On phones the fixed hamburger overlaps the top bar's right edge. The
    // account/sign-out controls also live in the mobile overlay menu, so hide
    // the desktop-bar copies here rather than let them collide with the burger.
    "@media(max-width:768px){#lpSynthNav .lp-acct,#lpSynthNav .lp-signout{display:none;}}",
    "#lpMenu a.lp-row.lp-acct-row{background:rgba(232,255,71,0.07);margin:0 -16px;padding-left:16px;padding-right:16px;}",
    "#lpMenu a.lp-row.lp-acct-row .ic{color:var(--accent,#e8ff47);}",
    ".lp-signout{background:transparent;border:1px solid var(--border,#26262e);color:var(--muted,#7a7a8a);font-family:'Inter',sans-serif;font-size:0.8rem;font-weight:600;padding:4px 11px;border-radius:5px;cursor:pointer;line-height:1.4;}",
    ".lp-signout:hover{color:var(--text,#e2e2e8);border-color:var(--muted,#7a7a8a);}",
    "#lpMenu .lp-signout-row{display:block;width:100%;text-align:center;background:transparent;border:1px solid var(--border,#26262e);border-radius:8px;color:var(--muted,#7a7a8a);font-family:'Inter',sans-serif;font-size:15px;font-weight:600;padding:13px;margin-top:10px;cursor:pointer;}",
    "#lpMenu .lp-signout-row:hover{color:var(--text,#e2e2e8);}",
    // Canonical footer (see synthesizeFooter). Scoped under #lpFooter with its
    // own classes so it never depends on — or collides with — a page's own
    // .footer-* styles. Three content-width columns, evenly distributed.
    "#lpFooter{border-top:1px solid var(--border,#26262e);background:var(--bg,#0c0c0e);padding:2.5rem 2rem 2rem;margin-top:2rem;font-family:'Inter',sans-serif;line-height:1.6;}",
    "#lpFooter a{text-decoration:none;color:inherit;}",
    "#lpFooter .lpf-inner{max-width:1040px;margin:0 auto;display:grid;grid-template-columns:auto auto auto;justify-content:space-between;column-gap:3rem;row-gap:2rem;align-items:start;}",
    "#lpFooter .lpf-brand{max-width:360px;}",
    "#lpFooter .lpf-mark{display:flex;align-items:center;gap:0.6rem;font-size:1rem;font-weight:800;color:var(--text,#e2e2e8);letter-spacing:-0.02em;}",
    "#lpFooter .lpf-mark i{width:28px;height:28px;background:var(--accent,#e8ff47);color:#000;border-radius:6px;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:0.9rem;}",
    "#lpFooter .lpf-mark b{color:var(--accent,#e8ff47);font-weight:800;}",
    "#lpFooter .lpf-brand p{font-size:0.8rem;color:var(--muted,#7a7a8a);margin-top:0.6rem;line-height:1.6;}",
    "#lpFooter .lpf-col h4{font-size:0.75rem;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;color:var(--muted,#7a7a8a);margin-bottom:0.75rem;}",
    "#lpFooter .lpf-col a{display:block;font-size:0.85rem;color:var(--muted,#7a7a8a);margin-bottom:0.45rem;transition:color .15s;}",
    "#lpFooter .lpf-col a:hover{color:var(--text,#e2e2e8);}",
    "#lpFooter .lpf-bottom{max-width:1040px;margin:1.75rem auto 0;padding-top:1.5rem;border-top:1px solid var(--border,#26262e);display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:1rem;}",
    "#lpFooter .lpf-bottom p{font-size:0.75rem;color:var(--muted,#7a7a8a);}",
    "#lpFooter .lpf-copy{display:flex;flex-direction:column;gap:0.45rem;}",
    "#lpFooter .lpf-copy a{font-size:0.75rem;color:var(--accent,#e8ff47);text-decoration:none;width:fit-content;}",
    "#lpFooter .lpf-copy a:hover{text-decoration:underline;}",
    "#lpFooter .lpf-bottom .lpf-disc{opacity:0.7;max-width:520px;line-height:1.5;font-size:0.72rem;}",
    "@media(max-width:760px){#lpFooter .lpf-inner{grid-template-columns:1fr 1fr;justify-content:normal;column-gap:2rem;row-gap:1.75rem;}#lpFooter .lpf-brand{grid-column:1 / -1;max-width:none;}}",
    "@media(max-width:460px){#lpFooter .lpf-inner{grid-template-columns:1fr;}}",
    // Back-to-top button (see build). Mobile-only: display:none on desktop where
    // the sticky nav already covers this; on phones it fades in past ~600px of
    // scroll. Bottom-right so it never collides with the top-right hamburger.
    "#lpTop{position:fixed;bottom:18px;right:16px;z-index:999;width:46px;height:46px;border-radius:50%;background:var(--surface,#141418);border:1px solid var(--border,#26262e);color:var(--accent,#e8ff47);display:none;align-items:center;justify-content:center;cursor:pointer;padding:0;box-shadow:0 6px 18px rgba(0,0,0,0.45);opacity:0;transform:translateY(10px);pointer-events:none;transition:opacity .22s ease,transform .22s ease,border-color .15s;-webkit-tap-highlight-color:transparent;}",
    "#lpTop svg{width:20px;height:20px;}",
    "#lpTop:hover{border-color:var(--accent,#e8ff47);}",
    "#lpTop.lp-show{opacity:1;transform:translateY(0);pointer-events:auto;}",
    "@media(max-width:768px){#lpTop{display:flex;}}",
    "@media(prefers-reduced-motion:reduce){#lpTop{transition:none;}}",
    // Site-map filter (see synthesizeSiteFilter). Injected only on site-map.html.
    "#lpSiteFilter{position:sticky;top:56px;z-index:50;background:rgba(12,12,14,0.98);border-bottom:1px solid var(--border,#26262e);padding:0.9rem 0 1.9rem;margin:0.6rem 0 3.2rem;font-family:'Inter',sans-serif;}",
    "#lpSiteFilter .lpf-row{display:flex;gap:0.9rem;align-items:center;}",
    "#lpSiteFilter .lpf-field{position:relative;flex:1;}",
    "#lpSiteFilter input{width:100%;background:var(--surface,#141418);border:1px solid var(--border,#26262e);border-radius:10px;color:var(--text,#e2e2e8);font-family:'Inter',sans-serif;font-size:0.95rem;padding:0.7rem 2.4rem;outline:none;transition:border-color .15s;}",
    "#lpSiteFilter input::placeholder{color:var(--muted,#7a7a8a);}",
    "#lpSiteFilter input:focus{border-color:var(--accent,#e8ff47);}",
    "#lpSiteFilter .lpf-mag{position:absolute;left:0.8rem;top:50%;transform:translateY(-50%);color:var(--muted,#7a7a8a);width:16px;height:16px;pointer-events:none;}",
    "#lpSiteFilter .lpf-clear{position:absolute;right:0.55rem;top:50%;transform:translateY(-50%);background:transparent;border:none;color:var(--muted,#7a7a8a);cursor:pointer;font-size:1.15rem;line-height:1;padding:0.2rem 0.35rem;border-radius:6px;display:none;}",
    "#lpSiteFilter .lpf-clear:hover{color:var(--text,#e2e2e8);}",
    "#lpSiteFilter .lpf-count{font-family:var(--mono,monospace);font-size:0.75rem;color:var(--muted,#7a7a8a);white-space:nowrap;}",
    "#lpSiteFilterNone{display:none;font-family:var(--mono,monospace);font-size:0.9rem;color:var(--muted,#7a7a8a);padding:1.5rem 0.25rem;}",
    "#lpMapStat{font-family:'IBM Plex Mono',monospace;font-size:0.8rem;color:var(--muted,#7a7a8a);letter-spacing:0.02em;margin:0 0 1.15rem;}",
    "#lpMapStat strong{color:var(--accent,#e8ff47);font-weight:600;}",
    ".tree-grid .lpf-more{margin:0.55rem 0 0 1.1rem;font-family:'IBM Plex Mono',monospace;font-size:0.72rem;color:var(--accent,#e8ff47);background:transparent;border:1px solid var(--border,#26262e);border-radius:7px;padding:0.3rem 0.72rem;cursor:pointer;transition:border-color .15s,background .15s;}",
    ".tree-grid .lpf-more:hover{border-color:var(--accent,#e8ff47);background:rgba(232,255,71,0.06);}",
    ".tree-grid mark{background:rgba(232,255,71,0.28);color:var(--accent,#e8ff47);border-radius:2px;padding:0 1px;}",
    "#lpGuidesGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:0.7rem;}",
    "#lpGuidesGrid .lp-gcard{display:flex;align-items:flex-start;gap:0.9rem;background:var(--surface,#141418);border:1px solid var(--border,#26262e);border-left:3px solid var(--accent,#e8ff47);border-radius:12px;padding:1rem 1.1rem;text-decoration:none;color:inherit;transition:background .15s,border-color .15s;}",
    "#lpGuidesGrid .lp-gcard:hover{background:var(--surface2,#1c1c22);border-color:var(--accent,#e8ff47);}",
    "#lpGuidesGrid .lp-gic{font-size:1.5rem;flex:none;width:2.4rem;height:2.4rem;display:flex;align-items:center;justify-content:center;background:var(--surface2,#1c1c22);border:1px solid var(--border,#26262e);border-radius:9px;}",
    "#lpGuidesGrid .lp-gbody{flex:1;min-width:0;display:flex;flex-direction:column;}",
    "#lpGuidesGrid .lp-gtitle{font-size:0.95rem;font-weight:600;color:var(--text,#e2e2e8);line-height:1.25;}",
    "#lpGuidesGrid .lp-gtag{font-family:'IBM Plex Mono',monospace;font-size:0.68rem;color:var(--muted,#7a7a8a);margin-top:0.2rem;}",
    "#lpGuidesGrid .lp-gblurb{font-size:0.85rem;color:#a9a9b8;line-height:1.45;margin-top:0.28rem;}",
    "#lpGuidesGrid .lp-gbody{align-self:stretch;}",
    "#lpGuidesGrid .lp-gmeta{display:flex;flex-wrap:wrap;gap:0.35rem;margin-top:auto;padding-top:0.55rem;}",
    "#lpGuidesGrid .lp-gchip{font-family:'IBM Plex Mono',monospace;font-size:0.63rem;letter-spacing:0.03em;color:var(--muted,#7a7a8a);background:var(--surface2,#1c1c22);border:1px solid var(--border,#26262e);border-radius:4px;padding:0.12rem 0.42rem;white-space:nowrap;}",
    "#lpGuidesGrid .lp-gchip-n{color:var(--accent,#e8ff47);border-color:rgba(232,255,71,0.35);}",
    "#lpGuidesGrid .lp-gcard:hover .lp-gchip{background:var(--bg,#0c0c0e);}",
    "#lpGuidesGrid .lp-garrow{color:var(--muted,#7a7a8a);font-size:1.05rem;flex:none;}",
    "#lpGuidesGrid .lp-gcard:hover .lp-garrow{color:var(--accent,#e8ff47);}"
  ].join("");

  // Removes the hardcoded "Evidence-first" nav tag wherever it appears.
  // Matches on TEXT, not on the class: dji-mini-5-pro-review.html uses
  // <span class="nav-tag">FULL REVIEW</span> for something unrelated, and a
  // class-based selector would silently eat it.
  function retireEvidenceTag() {
    Array.prototype.forEach.call(document.querySelectorAll(".nav-tag"), function (el) {
      if (el.textContent.trim().toLowerCase() === "evidence-first") {
        el.parentNode.removeChild(el);
      }
    });
  }

  // Account link: appended to the desktop nav, and inserted as the first row
  // of the mobile overlay (it is the only non-category item).
  // Where the desktop account controls go. index.html and the article pages
  // have a .nav-links div; deals.html uses a different shell (nav.topnav with
  // only a sitemark) and has none. Rather than edit deals.html — which AGENTS.md
  // assigns to the deal-radar task — create a holder inside whatever nav exists.
  // .topnav .wrap is already flex with space-between, so it lands on the right.
  // 30 pages (15 guides, 15 articles) have no <nav> element at all — they have
  // never had site navigation, which is a bigger problem than the account link.
  // Build a minimal one rather than leaving them orphaned.
  // nav.js owns the bar outright: the page's own <nav> is removed and replaced
  // with one canonical bar. Editing 110 pages into agreement was never going to
  // hold — the next generated article would drift again.
  function synthesizeNav() {
    var existing = document.getElementById("lpSynthNav");
    if (existing) return existing;

    Array.prototype.forEach.call(document.querySelectorAll("nav"), function (el) {
      if (el.id !== "lpSynthNav" && el.parentNode) el.parentNode.removeChild(el);
    });

    var links = TOPNAV.map(function (l) {
      return '<a class="lp-top" href="' + l.href + '">' + l.label + '</a>';
    }).join("");

    var bar = document.createElement("nav");
    bar.id = "lpSynthNav";
    bar.innerHTML =
      '<a class="lp-mark" href="/"><i>&#8853;</i>Loiter<b>Point</b></a>' +
      '<div class="lp-right nav-links">' + links + '</div>';
    document.body.insertBefore(bar, document.body.firstChild);
    return bar;
  }

  function navLinksHost() {
    var bar = synthesizeNav();
    return bar ? bar.querySelector(".lp-right") : null;
  }

  function addAccountLink(menuBody) {
    var navLinks = navLinksHost();
    if (navLinks && !navLinks.querySelector(".lp-acct")) {
      var a = document.createElement("a");
      a.className = "lp-acct";
      a.href = "/account.html";
      a.textContent = "Account";
      navLinks.appendChild(a);
    }
    if (menuBody && !menuBody.querySelector(".lp-acct-row")) {
      var row = document.createElement("a");
      row.className = "lp-row lp-acct-row";
      row.href = "/account.html";
      row.textContent = "Account";
      // Place Account after the nav rows (before the site-map CTA), matching
      // the desktop bar where Account sits at the end.
      var acctCta = menuBody.querySelector(".lp-cta");
      menuBody.insertBefore(row, acctCta || menuBody.firstChild);
    }

    maybeAddSignOut(menuBody);
  }

  // Sitewide sign-out, without making every anonymous visitor download the
  // Firebase SDK.
  //
  // account.html sets localStorage "lp_auth" on sign-in and clears it on
  // sign-out. Reading that is free and needs no SDK, so logged-out traffic
  // (nearly all of it) pays nothing.
  //
  // Deliberately NOT reading Firebase's own persistence: it lives in IndexedDB,
  // the schema is internal, and reading it is async. An earlier version of this
  // checked for a "firebase:authUser:" localStorage key, which does not exist
  // in current SDK versions — the button silently never appeared.
  //
  // The flag means "probably signed in", not proof; it can be stale if the
  // token was revoked. onAuthStateChanged below is the authority, and clears
  // the flag if it disagrees.
  var menuBodyRef = null;

  function maybeAddSignOut(menuBody) {
    try {
      if (localStorage.getItem("lp_auth") !== "1") return;
    } catch (e) { return; }

    var navLinks = navLinksHost();
    var deskBtn = null;
    if (navLinks && !navLinks.querySelector(".lp-signout")) {
      deskBtn = document.createElement("button");
      deskBtn.className = "lp-signout";
      deskBtn.type = "button";
      deskBtn.textContent = "Sign out";
      deskBtn.disabled = true;
      navLinks.appendChild(deskBtn);
    }

    var menuBtn = null;
    if (menuBody && !menuBody.querySelector(".lp-signout-row")) {
      menuBtn = document.createElement("button");
      menuBtn.className = "lp-signout-row";
      menuBtn.type = "button";
      menuBtn.textContent = "Sign out";
      menuBtn.disabled = true;
      // Appended last, below the site-map CTA. Sign out is destructive and the
      // menu is opened constantly for browsing — keeping it away from the
      // category rows avoids thumb-slip sign-outs.
      menuBody.appendChild(menuBtn);
    }

    var V = "https://www.gstatic.com/firebasejs/12.16.0/";
    Promise.all([import(V + "firebase-app.js"), import(V + "firebase-auth.js")])
      .then(function (mods) {
        // account.html already creates the default app. Calling initializeApp
        // again there throws "duplicate-app" unless the options match exactly,
        // so reuse whatever exists and only create one if there is none.
        var appMod = mods[0];
        var app = appMod.getApps().length
          ? appMod.getApp()
          : appMod.initializeApp({
              apiKey: "AIzaSyBK0BtlKD1ye06vqlZQbLC_oLepD_z9hS4",
              authDomain: "loiterpoint.firebaseapp.com",
              projectId: "loiterpoint",
              storageBucket: "loiterpoint.firebasestorage.app",
              messagingSenderId: "720833786375",
              appId: "1:720833786375:web:5a064020a9ccef596ab0a2",
              measurementId: "G-4B11NT8CR4"
            });
        var authMod = mods[1];
        var auth = authMod.getAuth(app);

        function remove(el) { if (el && el.parentNode) el.parentNode.removeChild(el); }

        authMod.onAuthStateChanged(auth, function (user) {
          if (!user) {
            try { localStorage.removeItem("lp_auth"); } catch (e) {}
            remove(deskBtn); remove(menuBtn);
            return;
          }
          [deskBtn, menuBtn].forEach(function (b) {
            if (!b) return;
            b.disabled = false;
            b.title = "Signed in as " + user.email;
            b.onclick = function () {
              b.disabled = true;
              b.textContent = "Signing out\u2026";
              authMod.signOut(auth).then(function () {
                try { localStorage.removeItem("lp_auth"); } catch (e) {}
                location.reload();
              });
            };
          });
        });
      })
      .catch(function (err) {
        // Offline or CDN blocked. Leave the buttons out rather than showing
        // a control that silently does nothing.
        console.warn("Sign-out unavailable:", err);
        if (deskBtn && deskBtn.parentNode) deskBtn.parentNode.removeChild(deskBtn);
        if (menuBtn && menuBtn.parentNode) menuBtn.parentNode.removeChild(menuBtn);
      });
  }

  // nav.js owns the footer outright, same as the nav bar: remove the page's own
  // <footer> (and a divider immediately above it, so the border-top doesn't
  // double up) and append one canonical footer. Pages that never had a footer
  // get one too. check_surfaced.py reads the static HTML, not this runtime DOM,
  // so removing per-page footer link lists here does not affect surfacing.
  function synthesizeFooter() {
    if (document.getElementById("lpFooter")) return;

    Array.prototype.forEach.call(document.querySelectorAll("footer"), function (el) {
      if (el.id === "lpFooter") return;
      var prev = el.previousElementSibling;
      if (prev && prev.tagName === "HR" &&
          (prev.className || "").indexOf("divider") !== -1 && prev.parentNode) {
        prev.parentNode.removeChild(prev);
      }
      if (el.parentNode) el.parentNode.removeChild(el);
    });

    function linkList(items) {
      return items.map(function (l) {
        return '<a href="' + l.href + '">' + l.label + '</a>';
      }).join("");
    }

    var f = document.createElement("footer");
    f.id = "lpFooter";
    f.innerHTML =
      '<div class="lpf-inner">' +
        '<div class="lpf-brand">' +
          '<a class="lpf-mark" href="/"><i>&#8853;</i>Loiter<b>Point</b></a>' +
          '<p>' + FOOTER.tagline + '</p>' +
        '</div>' +
        '<div class="lpf-col"><h4>Popular Guides</h4>' + linkList(FOOTER.guides) + '</div>' +
        '<div class="lpf-col"><h4>Site</h4>' + linkList(FOOTER.site) + '</div>' +
      '</div>' +
      '<div class="lpf-bottom">' +
        '<div class="lpf-copy"><p>' + FOOTER.copyright + '</p>' +
          '<a href="/sitemap.xml">Sitemap (XML)</a></div>' +
        '<p class="lpf-disc">' + FOOTER.disclosure + '</p>' +
      '</div>';
    document.body.appendChild(f);
    return f;
  }

  // Home page only: keep the "Guides & full reviews" hero stat honest by
  // computing it live — sum of the category tile counts (articles, kept accurate
  // by surface_articles) plus the buyer-guide count — instead of a hardcoded
  // number that drifts. The guide count comes from the shared GUIDES list (the
  // same one that renders the site map's Buyer Guides section), so they agree.
  function syncHomeStat() {
    var target = null;
    Array.prototype.forEach.call(document.querySelectorAll(".stat-item"), function (item) {
      var label = item.querySelector(".stat-label");
      if (label && /guides/i.test(label.textContent)) target = item.querySelector(".stat-num");
    });
    if (!target) return;
    var tiles = document.querySelectorAll(".cat-card .cat-count");
    if (!tiles.length) return;
    var articles = 0;
    Array.prototype.forEach.call(tiles, function (el) {
      var m = (el.textContent || "").match(/\d+/);
      if (m) articles += parseInt(m[0], 10);
    });
    // guides come from the same GUIDES list that renders the site map's Buyer
    // Guides section, so the two counts can never drift apart.
    target.textContent = articles + GUIDES.length;
  }

  // Buyer Guides page (/guides/): fill #lpGuidesGrid with a card per guide from
  // the single-source GUIDES list, sorted A–Z (leading "The" ignored). Same list
  // that drives the site map + home count, so all three stay in lockstep.
  function renderGuidesPage() {
    var grid = document.getElementById("lpGuidesGrid");
    if (!grid || !GUIDES || !GUIDES.length) return;
    function gkey(s) { return s.toLowerCase().replace(/^(the |a |an )/, ""); }
    function gesc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

    grid.innerHTML = GUIDES.slice().sort(function (a, b) {
      return gkey(a.label) < gkey(b.label) ? -1 : gkey(a.label) > gkey(b.label) ? 1 : 0;
    }).map(function (g) {
      // Blurb is hand-written; the picks/price chips are derived by
      // surface_articles.py from each guide's own markup, so they stay honest.
      var blurb = g.blurb
        ? '<span class="lp-gblurb">' + gesc(g.blurb) + '</span>'
        : "";
      var chips = "";
      if (g.picks) {
        chips += '<span class="lp-gchip lp-gchip-n">' + g.picks +
          (g.picks === 1 ? " pick" : " picks") + '</span>';
      }
      if (g.price) chips += '<span class="lp-gchip">' + gesc(g.price) + '</span>';
      if (!chips) {
        chips = '<span class="lp-gchip">Buyer&#39;s guide</span>';
      }
      return '<a class="lp-gcard" href="' + g.href + '">' +
        '<span class="lp-gic">' + (g.icon || "📖") + '</span>' +
        '<span class="lp-gbody"><span class="lp-gtitle">' + gesc(g.label) + '</span>' +
        blurb + '<span class="lp-gmeta">' + chips + '</span></span>' +
        '<span class="lp-garrow">&rarr;</span></a>';
    }).join("");
  }

  // Site-map page only: inject a "type to filter" box over the category tree.
  // Path-gated and operates on the existing .tree-grid / .branch / .leaves markup,
  // so it keeps working even if site-map.html is regenerated. Matches on the
  // article TITLE only (never the guide/review tag label) plus the category name.
  function synthesizeSiteFilter() {
    if (!/\/site-map\.html$/.test(location.pathname)) return;
    var grid = document.querySelector(".tree-grid");
    if (!grid || document.getElementById("lpSiteFilter")) return;

    // Render the Buyer Guides section from the single-source GUIDES list before
    // we read the branches below, so it's counted, filtered, sorted and capped
    // exactly like a category. This is the same list the home hero stat counts.
    if (GUIDES && GUIDES.length && !grid.querySelector(".lp-guides-branch")) {
      function gkey(s) { return s.toLowerCase().replace(/^(the |a |an )/, ""); }
      function gesc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
      var gleaves = GUIDES.slice().sort(function (a, b) {
        return gkey(a.label) < gkey(b.label) ? -1 : gkey(a.label) > gkey(b.label) ? 1 : 0;
      }).map(function (g) {
        return '<li><a href="' + g.href + '">' + gesc(g.label) + '</a><span class="tag">guide</span></li>';
      }).join("");
      var gb = document.createElement("div");
      gb.className = "branch lp-guides-branch";
      gb.innerHTML =
        '<div class="branch-head"><span class="branch-icon">📖</span>' +
        '<h2 class="branch-name"><a href="/guides/">Buyer Guides</a></h2>' +
        '<span class="branch-count">' + GUIDES.length + '</span></div>' +
        '<ul class="leaves">' + gleaves + '</ul>';
      grid.appendChild(gb);
    }

    var branches = Array.prototype.map.call(grid.querySelectorAll(".branch"), function (b) {
      var nameEl = b.querySelector(".branch-name");
      return {
        el: b,
        name: (nameEl ? nameEl.textContent : "").toLowerCase(),
        leaves: Array.prototype.map.call(b.querySelectorAll(".leaves li"), function (li) {
          var a = li.querySelector("a");
          // match the TITLE text only — li.textContent would include the tag label
          return { li: li, a: a, text: (a ? a.textContent : "").toLowerCase(), orig: a ? a.textContent : "" };
        })
      };
    });
    var TOTAL = branches.reduce(function (n, b) { return n + b.leaves.length; }, 0);
    if (!TOTAL) return;

    // Breadth stat under the page title — counts derived live from the map, so
    // it updates automatically as articles/categories are added or removed.
    var titleEl = document.querySelector(".page-title");
    if (titleEl && !document.getElementById("lpMapStat")) {
      var stat = document.createElement("div");
      stat.id = "lpMapStat";
      stat.innerHTML =
        "<strong>" + TOTAL + "</strong> guides &amp; reviews across " +
        "<strong>" + branches.length + "</strong> categor" +
        (branches.length === 1 ? "y" : "ies");
      titleEl.insertAdjacentElement("afterend", stat);
    }

    // Long-category collapse: a category with more than LEAF_CAP items shows only
    // the first LEAF_CAP by default, with a toggle for the rest. Keeps the grid
    // balanced without hiding anything from the filter or search engines. When a
    // query is active the cap is ignored so a match is never hidden (see apply).
    var LEAF_CAP = 5;
    branches.forEach(function (b) {
      if (b.leaves.length <= LEAF_CAP) return;
      b.collapsed = true;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lpf-more";
      btn.setAttribute("aria-expanded", "false");
      var ul = b.el.querySelector(".leaves");
      if (ul && ul.parentNode) ul.parentNode.insertBefore(btn, ul.nextSibling);
      b.moreBtn = btn;
      btn.addEventListener("click", function () { b.collapsed = !b.collapsed; apply(); });
    });

    var bar = document.createElement("div");
    bar.id = "lpSiteFilter";
    bar.innerHTML =
      '<div class="lpf-row">' +
        '<div class="lpf-field">' +
          '<svg class="lpf-mag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
          '<input type="search" role="searchbox" autocomplete="off" aria-label="Filter the site map" placeholder="Filter ' + TOTAL + ' guides & reviews…">' +
          '<button class="lpf-clear" type="button" aria-label="Clear filter">✕</button>' +
        '</div>' +
        '<span class="lpf-count" aria-live="polite">' + TOTAL + ' pages</span>' +
      '</div>';
    grid.parentNode.insertBefore(bar, grid);

    var none = document.createElement("div");
    none.id = "lpSiteFilterNone";
    grid.parentNode.insertBefore(none, grid);

    var input = bar.querySelector("input");
    var clearBtn = bar.querySelector(".lpf-clear");
    var count = bar.querySelector(".lpf-count");

    // keep the sticky offset just under the synthesized nav bar (height varies)
    function placeUnderNav() {
      var nv = document.getElementById("lpSynthNav");
      bar.style.top = (nv ? nv.offsetHeight : 56) + "px";
    }
    placeUnderNav();
    window.addEventListener("resize", placeUnderNav);

    function esc(s) { return s.replace(/[&<>]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]; }); }
    function mark(a, orig, q) {
      if (!a) return;
      if (!q) { a.textContent = orig; return; }
      var i = orig.toLowerCase().indexOf(q);
      if (i < 0) { a.textContent = orig; return; }
      a.innerHTML = esc(orig.slice(0, i)) + "<mark>" + esc(orig.slice(i, i + q.length)) + "</mark>" + esc(orig.slice(i + q.length));
    }
    function apply() {
      var q = input.value.trim().toLowerCase();
      var shown = 0;
      branches.forEach(function (b) {
        var nameHit = q && b.name.indexOf(q) !== -1;
        var any = 0;
        // With no query, a collapsed long category shows only its first LEAF_CAP
        // items; while filtering, every match shows regardless of the cap.
        var capped = !q && b.collapsed && b.moreBtn;
        b.leaves.forEach(function (l, idx) {
          var matches = !q || nameHit || l.text.indexOf(q) !== -1;
          var visible = q ? matches : (capped ? idx < LEAF_CAP : true);
          l.li.style.display = visible ? "" : "none";
          mark(l.a, l.orig, (q && !nameHit) ? q : "");
          if (matches) { any++; shown++; }
        });
        b.el.style.display = any ? "" : "none";
        if (b.moreBtn) {
          var showBtn = !q && any > 0;
          b.moreBtn.style.display = showBtn ? "" : "none";
          if (showBtn) {
            b.moreBtn.textContent = b.collapsed
              ? ("Show all " + b.leaves.length + " ↓")
              : "Show fewer ↑";
            b.moreBtn.setAttribute("aria-expanded", b.collapsed ? "false" : "true");
          }
        }
      });
      clearBtn.style.display = q ? "block" : "none";
      count.textContent = q ? (shown + " of " + TOTAL) : (TOTAL + " pages");
      if (q && shown === 0) {
        none.style.display = "block";
        none.textContent = "No pages match “" + input.value.trim() + "”.";
        grid.style.display = "none";
      } else {
        none.style.display = "none";
        grid.style.display = "";
      }
    }
    input.addEventListener("input", apply);
    input.addEventListener("keydown", function (e) { if (e.key === "Escape") { input.value = ""; apply(); } });
    clearBtn.addEventListener("click", function () { input.value = ""; apply(); input.focus(); });
    apply();
  }

  function build() {
    var style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);

    var burger = document.createElement("button");
    burger.id = "lpBurger";
    burger.setAttribute("aria-label", "Open menu");
    burger.setAttribute("aria-expanded", "false");
    burger.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
    document.body.appendChild(burger);

    // Belt-and-suspenders: also toggle the burger by viewport width in JS, so
    // it still appears on narrow screens even if the CSS media query is
    // overridden by page styles or a stale cached stylesheet.
    function syncBurger() {
      burger.style.display = (window.innerWidth <= 768) ? "flex" : "none";
    }
    syncBurger();
    window.addEventListener("resize", syncBurger);

    // Mobile menu mirrors the desktop bar (TOPNAV) rather than listing every
    // category — the two navs were showing different things, which read as a
    // bug. Categories are still reachable via Buyer Guides and the site map.
    var rows = TOPNAV.map(function (l) {
      return '<a class="lp-row" href="' + l.href + '">' + l.label + '</a>';
    }).join("");

    var menu = document.createElement("div");
    menu.id = "lpMenu";
    menu.innerHTML =
      '<div class="lp-top"><a class="lp-logo" href="/"><i>⊕</i>Loiter<b>Point</b></a>' +
      '<button class="lp-x" aria-label="Close menu">✕</button></div>' +
      '<div class="lp-body">' + rows +
      '<a class="lp-cta" href="/site-map.html">View full site map →</a></div>';
    document.body.appendChild(menu);

    function setOpen(open) {
      menu.classList.toggle("open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    }
    burger.addEventListener("click", function () { setOpen(!menu.classList.contains("open")); });
    menu.querySelector(".lp-x").addEventListener("click", function () { setOpen(false); });
    // Close the overlay on any link tap — same-page hash jumps don't reload,
    // so without this the menu stays open and body scrolling stays locked.
    Array.prototype.forEach.call(menu.querySelectorAll("a"), function (a) {
      a.addEventListener("click", function () { setOpen(false); });
    });

    retireEvidenceTag();
    synthesizeFooter();
    syncHomeStat();
    renderGuidesPage();

    // Back-to-top: CSS keeps it display:none above 768px, so this only ever
    // shows on mobile. Reveal it past ~600px of scroll; smooth-scroll on tap
    // unless the visitor prefers reduced motion.
    var toTop = document.createElement("button");
    toTop.id = "lpTop";
    toTop.type = "button";
    toTop.setAttribute("aria-label", "Back to top");
    toTop.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="19" x2="12" y2="6"/><polyline points="6 11 12 5 18 11"/></svg>';
    document.body.appendChild(toTop);
    var lpReduceMotion = false;
    try { lpReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
    function syncToTop() {
      var y = window.pageYOffset || document.documentElement.scrollTop || 0;
      toTop.classList.toggle("lp-show", y > 600);
    }
    window.addEventListener("scroll", syncToTop, { passive: true });
    syncToTop();
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: lpReduceMotion ? "auto" : "smooth" });
    });

    menuBodyRef = menu.querySelector(".lp-body");
    addAccountLink(menuBodyRef);

    // Site-map page only: type-to-filter box over the category tree.
    synthesizeSiteFilter();

    // account.html calls this after sign-in so the Sign out button appears
    // straight away instead of only after the next page load.
    window.lpAuthChanged = function () { maybeAddSignOut(menuBodyRef); };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", build);
  } else {
    build();
  }
})();
