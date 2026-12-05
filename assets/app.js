(function () {
  "use strict";

  var root = document.documentElement;
  var STORAGE_THEME = "hk-theme";
  var STORAGE_LANG = "hk-lang";
  var DEFAULT_EMAIL = "hadadkarsa@gmail.com";

  /* ------------------------------------------------------------------------
     State & Loaded Content (from content.json)
     ------------------------------------------------------------------------ */
  var contentData = null;
  var flatCopy = { en: null, id: null };
  var contactInfo = {
    email: DEFAULT_EMAIL,
    github: "",
    linkedin: ""
  };

  var currentLang = "en";
  try {
    var savedLang = localStorage.getItem(STORAGE_LANG);
    if (savedLang === "en" || savedLang === "id") currentLang = savedLang;
  } catch (e) {}

  var quipIndex = 0;
  var mottoIndex = 0;

  /* ------------------------------------------------------------------------
     Structured JSON -> flat [data-i18n] lookup map
     ------------------------------------------------------------------------ */
  function getPath(obj, path) {
    if (!obj || !path) return undefined;
    var parts = path.split(".");
    var cur = obj;
    for (var i = 0; i < parts.length; i++) {
      if (cur == null || typeof cur !== "object") return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function buildFlatDict(langObj) {
    if (!langObj || typeof langObj !== "object") return null;
    var sh = langObj.shared || {};
    var gw = langObj.gateway || {};
    var gwSt = gw.statuses || {};
    var gwBr = gw.branches || {};
    var gwDlg = gw.dialog || {};

    var pr = langObj.profile || {};
    var nav = pr.nav || {};
    var hero = pr.hero || {};
    var desk = pr.desk || {};
    var cl = desk.clusters || {};
    var ah = desk.afterHours || {};
    var ahItems = ah.items || {};
    var det = pr.detour || {};
    var flt = det.filters || {};
    var roles = det.roles || {};
    var shelf = pr.shelf || {};
    var edu = shelf.education || {};
    var paper = shelf.paperAndCerts || {};
    var specs = shelf.specs || {};
    var cnt = pr.contact || {};

    var r1 = roles.platformEngineer || {};
    var r1b = Array.isArray(r1.bullets) ? r1.bullets : [];
    var r2 = roles.bflpIt || {};
    var r3 = roles.databaseEngineer || {};
    var r3b = Array.isArray(r3.bullets) ? r3.bullets : [];
    var r4 = roles.dbaIntern || {};
    var r5 = roles.idcamp || {};
    var r6 = roles.bangkit || {};
    var r7 = roles.rakamin || {};
    var r8 = roles.telus || {};
    var r9 = roles.auroraCoffee || {};
    var r10 = roles.amazonGarden || {};
    var r11 = roles.diskominfoPati || {};
    var r12 = roles.kujiraMatcha || {};

    var dict = {
      /* Shared chrome */
      skipLink: sh.skipLink,
      themeToDark: sh.themeToDark,
      themeToLight: sh.themeToLight,
      menuLabel: sh.menuLabel,
      copiedToast: sh.copiedToast,
      footerLoc: sh.footerLoc,
      footerGatewayLink: sh.footerGatewayLink,

      /* Gateway */
      gwTitle: gw.title,
      gwSub: gw.subtitle,
      gwStateActive: gwSt.active,
      gwStateExternal: gwSt.external,
      gwStateQuick: gwSt.quick,
      gwStateSoon: gwSt.soon,
      gwNodeProfileTitle: gwBr.profile && gwBr.profile.title,
      gwNodeProfileDesc: gwBr.profile && gwBr.profile.description,
      gwNodeProfileCta: gwBr.profile && gwBr.profile.cta,
      gwNodeGithubTitle: gwBr.github && gwBr.github.title,
      gwNodeGithubDesc: gwBr.github && gwBr.github.description,
      gwNodeGithubCta: gwBr.github && gwBr.github.cta,
      gwNodeContactTitle: gwBr.contact && gwBr.contact.title,
      gwNodeContactDesc: gwBr.contact && gwBr.contact.description,
      gwNodeContactCta: gwBr.contact && gwBr.contact.cta,
      gwNodeNotesTitle: gwBr.notes && gwBr.notes.title,
      gwNodeNotesDesc: gwBr.notes && gwBr.notes.description,
      gwNodeLabsTitle: gwBr.labs && gwBr.labs.title,
      gwNodeLabsDesc: gwBr.labs && gwBr.labs.description,
      gwDialogTitle: gwDlg.title,
      gwDialogSub: gwDlg.subtitle,
      gwCopyBtn: gwDlg.copyBtn,
      gwOpenFullProfile: gwDlg.openFullProfile,

      /* Profile nav & hero */
      navDesk: nav.desk,
      navDetour: nav.detour,
      navShelf: nav.shelf,
      navContact: nav.contact,
      backGateway: nav.backGateway,
      pHeroTitle: hero.title,
      pTagline: hero.tagline,
      pLede: hero.lede,
      pCtaPrimary: hero.ctaPrimary,
      pCtaSecondary: hero.ctaSecondary,

      /* Profile: On the desk */
      secDeskTitle: desk.title,
      secDeskSub: desk.subtitle,
      d1Title: cl.containers && cl.containers.title,
      d1Body: cl.containers && cl.containers.body,
      d2Title: cl.cloud && cl.cloud.title,
      d2Body: cl.cloud && cl.cloud.body,
      d3Title: cl.databases && cl.databases.title,
      d3Body: cl.databases && cl.databases.body,
      d4Title: cl.observability && cl.observability.title,
      d4Body: cl.observability && cl.observability.body,
      ahHeading: ah.heading,
      ah1Title: ahItems.ai && ahItems.ai.title,
      ah1Body: ahItems.ai && ahItems.ai.body,
      ah2Title: ahItems.coffee && ahItems.coffee.title,
      ah2Body: ahItems.coffee && ahItems.coffee.body,
      ah3Title: ahItems.sideBuilds && ahItems.sideBuilds.title,
      ah3Body: ahItems.sideBuilds && ahItems.sideBuilds.body,
      ah4Title: ahItems.availability && ahItems.availability.title,
      ah4Body: ahItems.availability && ahItems.availability.body,

      /* Profile: The detour */
      secDetourTitle: det.title,
      secDetourSub: det.subtitle,
      fltCore: flt.core,
      fltEarly: flt.early,
      fltAll: flt.all,
      detourTeaser: det.teaser,
      jPivot: det.pivot,

      j1Date: r1.date,
      j1Title: r1.title,
      j1Org: r1.org,
      j1a: r1b[0],
      j1b: r1b[1],
      j1c: r1b[2],

      j2Date: r2.date,
      j2Title: r2.title,
      j2Org: r2.org,
      j2Body: r2.body,

      j3Date: r3.date,
      j3Title: r3.title,
      j3Org: r3.org,
      j3a: r3b[0],
      j3b: r3b[1],
      j3c: r3b[2],

      j4Date: r4.date,
      j4Title: r4.title,
      j4Org: r4.org,
      j4Body: r4.body,

      j5Date: r5.date,
      j5Title: r5.title,
      j5Org: r5.org,
      j5Body: r5.body,

      j6Date: r6.date,
      j6Title: r6.title,
      j6Org: r6.org,
      j6Body: r6.body,

      j7Date: r7.date,
      j7Title: r7.title,
      j7Org: r7.org,
      j7Body: r7.body,

      j8Date: r8.date,
      j8Title: r8.title,
      j8Org: r8.org,
      j8Body: r8.body,

      j9Date: r9.date,
      j9Title: r9.title,
      j9Org: r9.org,
      j9Body: r9.body,

      j10Date: r10.date,
      j10Title: r10.title,
      j10Org: r10.org,
      j10Body: r10.body,

      j11Date: r11.date,
      j11Title: r11.title,
      j11Org: r11.org,
      j11Body: r11.body,

      j12Date: r12.date,
      j12Title: r12.title,
      j12Org: r12.org,
      j12Body: r12.body,

      /* Profile: Shelf */
      secShelfTitle: shelf.title,
      secShelfSub: shelf.subtitle,
      shelfEduHead: edu.heading,
      edu1Sub: edu.umk,
      edu2When: edu.bangkitWhen,
      edu2Sub: edu.bangkit,
      edu3Sub: edu.sma,
      shelfPaperHead: paper.heading,
      pubBody: paper.paperBody,
      cert1Sub: paper.cert1,
      cert2Sub: paper.cert2,
      shelfSpecsHead: specs.heading,
      specLangLabel: specs.languages && specs.languages.label,
      specLangVal: specs.languages && specs.languages.value,
      specBaseLabel: specs.base && specs.base.label,
      specBaseVal: specs.base && specs.base.value,
      specCollabLabel: specs.workingStyle && specs.workingStyle.label,
      specCollabVal: specs.workingStyle && specs.workingStyle.value,

      /* Profile: Contact */
      secContactTitle: cnt.title,
      secContactSub: cnt.subtitle,
      contactCopy: cnt.copyBtn,
      contactBack: cnt.backToGateway,
      contactReplyNote: cnt.replyNote
    };

    return dict;
  }

  function getQuips(lang) {
    var list = contentData && contentData[lang] && contentData[lang].gateway && contentData[lang].gateway.quips;
    return Array.isArray(list) ? list : [];
  }

  function getMottos(lang) {
    var list = contentData && contentData[lang] && contentData[lang].profile && contentData[lang].profile.mottos;
    return Array.isArray(list) ? list : [];
  }

  /* ------------------------------------------------------------------------
     Contact Sync (mailto hrefs, display email, github & linkedin links)
     ------------------------------------------------------------------------ */
  function stripProtocol(url) {
    return String(url || "").replace(/^https?:\/\/(www\.)?/i, "").replace(/\/+$/, "");
  }

  function syncContactLinks() {
    if (contactInfo.email) {
      var mailLinks = document.querySelectorAll('a[href^="mailto:"]');
      for (var i = 0; i < mailLinks.length; i++) {
        mailLinks[i].setAttribute("href", "mailto:" + contactInfo.email);
        if (mailLinks[i].textContent.indexOf("@") !== -1) {
          mailLinks[i].textContent = contactInfo.email;
        }
      }
    }

    if (contactInfo.github) {
      var ghLinks = document.querySelectorAll('a[href*="github.com/"]');
      for (var g = 0; g < ghLinks.length; g++) {
        ghLinks[g].setAttribute("href", contactInfo.github);
        if (ghLinks[g].textContent.toLowerCase().indexOf("github.com/") !== -1) {
          ghLinks[g].textContent = stripProtocol(contactInfo.github) + " ↗";
        }
      }
    }

    if (contactInfo.linkedin) {
      var liLinks = document.querySelectorAll('a[href*="linkedin.com/"]');
      for (var l = 0; l < liLinks.length; l++) {
        liLinks[l].setAttribute("href", contactInfo.linkedin);
        if (liLinks[l].textContent.toLowerCase().indexOf("linkedin.com/") !== -1) {
          liLinks[l].textContent = stripProtocol(contactInfo.linkedin) + " ↗";
        }
      }
    }
  }

  function detectFallbackEmail() {
    var firstMail = document.querySelector('a[href^="mailto:"]');
    if (firstMail) {
      var raw = firstMail.getAttribute("href").replace(/^mailto:/i, "").trim();
      if (raw) return raw;
    }
    return DEFAULT_EMAIL;
  }

  /* ------------------------------------------------------------------------
     Theme helpers
     ------------------------------------------------------------------------ */
  function isDark() {
    var attr = root.getAttribute("data-theme");
    if (attr === "dark") return true;
    if (attr === "light") return false;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function initTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_THEME);
      if (saved === "light" || saved === "dark") {
        root.setAttribute("data-theme", saved);
      } else {
        root.setAttribute("data-theme", "light");
      }
    } catch (e) {
      root.setAttribute("data-theme", "light");
    }
    syncThemeUI();
  }

  function syncThemeUI() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    var dark = isDark();
    var dict = flatCopy[currentLang];
    var labelDark = (dict && dict.themeToDark) || (currentLang === "id" ? "Gelap" : "Dark");
    var labelLight = (dict && dict.themeToLight) || (currentLang === "id" ? "Terang" : "Light");
    var labelEl = btn.querySelector("[data-theme-label]");
    var iconSun = btn.querySelector("[data-icon-sun]");
    var iconMoon = btn.querySelector("[data-icon-moon]");
    if (labelEl) labelEl.textContent = dark ? labelLight : labelDark;
    if (iconSun) iconSun.style.display = dark ? "inline-block" : "none";
    if (iconMoon) iconMoon.style.display = dark ? "none" : "inline-block";
    btn.setAttribute("aria-pressed", String(dark));
  }

  function toggleTheme() {
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem(STORAGE_THEME, next);
    } catch (e) {}
    syncThemeUI();
  }

  /* ------------------------------------------------------------------------
     Language switcher + dynamic quip & motto sync
     ------------------------------------------------------------------------ */
  function renderQuip() {
    var bubble = document.getElementById("emblem-speech");
    if (!bubble) return;
    var quips = getQuips(currentLang);
    if (!quips.length) return;
    bubble.textContent = quips[quipIndex % quips.length];
  }

  function renderMotto() {
    var lineEl = document.getElementById("motto-line");
    var hintEl = document.getElementById("motto-hint");
    if (!lineEl || !hintEl) return;
    var list = getMottos(currentLang);
    if (!list.length) return;
    var item = list[mottoIndex % list.length];
    if (!item) return;
    lineEl.textContent = item.text != null ? item.text : (item.line || "");
    hintEl.textContent = item.hint != null ? item.hint : "";
  }

  function syncLangButtons(lang) {
    var btnEn = document.getElementById("lang-en");
    var btnId = document.getElementById("lang-id");
    if (btnEn) btnEn.setAttribute("aria-pressed", String(lang === "en"));
    if (btnId) btnId.setAttribute("aria-pressed", String(lang === "id"));
  }

  function applyLang(lang) {
    if (lang !== "en" && lang !== "id") return;
    currentLang = lang;
    root.lang = lang;
    try {
      localStorage.setItem(STORAGE_LANG, lang);
    } catch (e) {}

    syncLangButtons(lang);

    var dict = flatCopy[lang];
    var rawLang = contentData && contentData[lang];
    if (dict) {
      var nodes = document.querySelectorAll("[data-i18n]");
      for (var i = 0; i < nodes.length; i++) {
        var key = nodes[i].getAttribute("data-i18n");
        var val = Object.prototype.hasOwnProperty.call(dict, key)
          ? dict[key]
          : getPath(rawLang, key);
        if (typeof val === "string") {
          nodes[i].innerHTML = val;
        }
      }
      syncContactLinks();
    }

    renderQuip();
    renderMotto();
    syncThemeUI();
  }

  /* ------------------------------------------------------------------------
     Load content.json (graceful offline fallback when fetch is blocked)
     ------------------------------------------------------------------------ */
  function loadContent() {
    contactInfo.email = detectFallbackEmail();
    var url = root.getAttribute("data-content") || "content.json";
    if (window.location && window.location.protocol === "file:") return;
    if (typeof window.fetch !== "function") return;

    window.fetch(url, { cache: "no-cache" })
      .then(function (res) {
        if (!res.ok) return null;
        return res.json();
      })
      .then(function (data) {
        if (!data || typeof data !== "object") return;
        contentData = data;
        if (data.contact && typeof data.contact === "object") {
          if (data.contact.email) contactInfo.email = data.contact.email;
          if (data.contact.github) contactInfo.github = data.contact.github;
          if (data.contact.linkedin) contactInfo.linkedin = data.contact.linkedin;
        }
        flatCopy.en = buildFlatDict(data.en);
        flatCopy.id = buildFlatDict(data.id);
        syncContactLinks();
        applyLang(currentLang);
      })
      .catch(function () {
        /* Graceful fallback: keep pre-rendered HTML copy without console noise */
      });
  }

  /* ------------------------------------------------------------------------
     Toast + Clipboard
     ------------------------------------------------------------------------ */
  var toastTimer = null;
  function showToast(msg) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2400);
  }

  function copyEmail() {
    var email = contactInfo.email || DEFAULT_EMAIL;
    var dict = flatCopy[currentLang];
    var okMsg = (dict && dict.copiedToast) || (currentLang === "id" ? "Email berhasil disalin" : "Email copied to clipboard");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        function () { showToast(okMsg); },
        function () { showToast(email); }
      );
    } else {
      showToast(email);
    }
  }

  /* ------------------------------------------------------------------------
     Gateway Interactions
     ------------------------------------------------------------------------ */
  function initGateway() {
    var emblemBtn = document.getElementById("emblem-btn");
    var bubble = document.getElementById("emblem-speech");
    if (emblemBtn && bubble) {
      emblemBtn.addEventListener("click", function () {
        var quips = getQuips(currentLang);
        if (!quips.length) return;
        quipIndex = (quipIndex + 1) % quips.length;
        renderQuip();
      });
    }

    /* Highlight corresponding SVG connector line when hovering/focusing a node */
    var cards = document.querySelectorAll("[data-branch]");
    for (var i = 0; i < cards.length; i++) {
      (function (card) {
        var id = card.getAttribute("data-branch");
        var paths = document.querySelectorAll('[data-path="' + id + '"]');
        var joints = document.querySelectorAll('[data-joint="' + id + '"]');
        function lit(on) {
          for (var j = 0; j < paths.length; j++) paths[j].classList.toggle("is-lit", on);
          for (var k = 0; k < joints.length; k++) joints[k].classList.toggle("is-lit", on);
        }
        card.addEventListener("mouseenter", function () { lit(true); });
        card.addEventListener("mouseleave", function () { lit(false); });
        card.addEventListener("focus", function () { lit(true); });
        card.addEventListener("blur", function () { lit(false); });
      })(cards[i]);
    }

    /* Quick Contact Dialog */
    var dialog = document.getElementById("contact-dialog");
    var openBtn = document.getElementById("open-contact-dialog");
    var closeBtn = document.getElementById("close-contact-dialog");
    if (dialog && openBtn) {
      openBtn.addEventListener("click", function () {
        if (typeof dialog.showModal === "function") {
          dialog.showModal();
        } else {
          window.location.href = "profile/index.html#contact";
        }
      });
      if (closeBtn) {
        closeBtn.addEventListener("click", function () {
          dialog.close();
        });
      }
      dialog.addEventListener("click", function (e) {
        if (e.target === dialog) dialog.close();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Profile Interactions
     ------------------------------------------------------------------------ */
  function initProfile() {
    /* Mobile menu drawer */
    var menuBtn = document.getElementById("menu-toggle");
    var drawer = document.getElementById("mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", function () {
        var open = !drawer.classList.contains("open");
        drawer.classList.toggle("open", open);
        menuBtn.setAttribute("aria-expanded", String(open));
      });
      var dLinks = drawer.querySelectorAll("a");
      for (var i = 0; i < dLinks.length; i++) {
        dLinks[i].addEventListener("click", function () {
          drawer.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      }
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && drawer.classList.contains("open")) {
          drawer.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
          menuBtn.focus();
        }
      });
    }

    /* Interactive Desk Motto Shuffle */
    var mottoBtn = document.getElementById("motto-btn");
    if (mottoBtn) {
      mottoBtn.addEventListener("click", function () {
        var list = getMottos(currentLang);
        if (!list.length) return;
        mottoIndex = (mottoIndex + 1) % list.length;
        renderMotto();
      });
    }

    /* Detour 2-Chapter Ledger Filter + Interactive Teaser */
    var filterBtns = document.querySelectorAll("[data-journey-filter]");
    var items = document.querySelectorAll("[data-era]");
    var pivot = document.getElementById("journey-pivot");
    var teaserWrap = document.getElementById("detour-teaser-wrap");
    var openDetourBtn = document.getElementById("open-detour-btn");

    function setJourneyChapter(target) {
      for (var b = 0; b < filterBtns.length; b++) {
        var match = filterBtns[b].getAttribute("data-journey-filter") === target;
        filterBtns[b].setAttribute("aria-pressed", String(match));
      }
      for (var x = 0; x < items.length; x++) {
        var era = items[x].getAttribute("data-era");
        items[x].hidden = target !== "all" && era !== target;
      }
      if (pivot) pivot.hidden = target !== "all";
      if (teaserWrap) teaserWrap.hidden = target !== "core";
    }

    if (filterBtns.length && items.length) {
      setJourneyChapter("core");

      for (var f = 0; f < filterBtns.length; f++) {
        filterBtns[f].addEventListener("click", function () {
          setJourneyChapter(this.getAttribute("data-journey-filter"));
        });
      }

      if (openDetourBtn) {
        openDetourBtn.addEventListener("click", function () {
          setJourneyChapter("early");
          var detourTop = document.getElementById("detour-top");
          if (detourTop && typeof detourTop.scrollIntoView === "function") {
            detourTop.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        });
      }
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  initTheme();
  syncLangButtons(currentLang);
  root.lang = currentLang;

  var themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

  var langEn = document.getElementById("lang-en");
  var langId = document.getElementById("lang-id");
  if (langEn) langEn.addEventListener("click", function () { applyLang("en"); });
  if (langId) langId.addEventListener("click", function () { applyLang("id"); });

  var copyBtns = document.querySelectorAll("[data-copy-email]");
  for (var c = 0; c < copyBtns.length; c++) {
    copyBtns[c].addEventListener("click", copyEmail);
  }

  initGateway();
  initProfile();
  loadContent();
})();
