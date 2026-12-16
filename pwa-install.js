/* Tabac Luxe PWA install button.
   One tap on Android/Chrome (beforeinstallprompt); step-by-step
   Add-to-Home-Screen instructions on iOS Safari, which has no install API.
   No push, no marketing copy. Installs are counted privately: one row per device in Supabase app_installs (insert-only, never shown to visitors). Adults 18+.
   Optional: any element with [data-pwa-install] becomes an install button too. */
(function () {
  "use strict";

  var DISMISS_KEY = "tabacluxe-pwa-install-dismissed-at";
  var INSTALLED_KEY = "tabacluxe-pwa-installed";
  var DISMISS_DAYS = 30;
  var SHOW_DELAY_MS = 2500;

  var STRINGS = {
    en: {
      title: "Install Tabac Luxe",
      body: "Save the price guides and customs calculator on your phone. Adults 18+.",
      install: "Install",
      dismiss: "Not now",
      close: "Close",
      iosTitle: "Add Tabac Luxe to your Home Screen",
      iosSteps: [
        "Tap the Share button in Safari (the square with an arrow pointing up).",
        "Scroll down and tap \u201CAdd to Home Screen\u201D.",
        "Tap \u201CAdd\u201D. Tabac Luxe will appear on your Home Screen like an app."
      ],
      androidTitle: "Install Tabac Luxe",
      androidSteps: [
        "Tap the browser menu (three dots, top right).",
        "Tap \u201CInstall app\u201D or \u201CAdd to Home screen\u201D.",
        "Tap \u201CInstall\u201D to confirm."
      ]
    },
    fr: {
      title: "Installer Tabac Luxe",
      body: "Gardez les prix et le calculateur douanier sur votre t\u00e9l\u00e9phone. Adultes 18+.",
      install: "Installer",
      dismiss: "Plus tard",
      close: "Fermer",
      iosTitle: "Ajouter Tabac Luxe \u00e0 l\u2019\u00e9cran d\u2019accueil",
      iosSteps: [
        "Touchez le bouton Partager dans Safari (le carr\u00e9 avec une fl\u00e8che vers le haut).",
        "Faites d\u00e9filer et touchez \u00AB Sur l\u2019\u00e9cran d\u2019accueil \u00BB.",
        "Touchez \u00AB Ajouter \u00BB. Tabac Luxe appara\u00eetra comme une application."
      ],
      androidTitle: "Installer Tabac Luxe",
      androidSteps: [
        "Touchez le menu du navigateur (trois points, en haut \u00e0 droite).",
        "Touchez \u00AB Installer l\u2019application \u00BB ou \u00AB Ajouter \u00e0 l\u2019\u00e9cran d\u2019accueil \u00BB.",
        "Touchez \u00AB Installer \u00BB pour confirmer."
      ]
    },
    de: {
      title: "Tabac Luxe installieren",
      body: "Preislisten und Zollrechner auf dem Handy speichern. Ab 18 Jahren.",
      install: "Installieren",
      dismiss: "Sp\u00e4ter",
      close: "Schlie\u00dfen",
      iosTitle: "Tabac Luxe zum Home-Bildschirm hinzuf\u00fcgen",
      iosSteps: [
        "Tippen Sie in Safari auf Teilen (Quadrat mit Pfeil nach oben).",
        "Scrollen Sie nach unten und tippen Sie auf \u201EZum Home-Bildschirm\u201C.",
        "Tippen Sie auf \u201EHinzuf\u00fcgen\u201C. Tabac Luxe erscheint wie eine App."
      ],
      androidTitle: "Tabac Luxe installieren",
      androidSteps: [
        "Tippen Sie auf das Browser-Men\u00fc (drei Punkte oben rechts).",
        "Tippen Sie auf \u201EApp installieren\u201C oder \u201EZum Startbildschirm hinzuf\u00fcgen\u201C.",
        "Tippen Sie zur Best\u00e4tigung auf \u201EInstallieren\u201C."
      ]
    },
    nl: {
      title: "Tabac Luxe installeren",
      body: "Bewaar de prijslijsten en douanecalculator op uw telefoon. 18+.",
      install: "Installeren",
      dismiss: "Later",
      close: "Sluiten",
      iosTitle: "Tabac Luxe op het beginscherm zetten",
      iosSteps: [
        "Tik in Safari op Deel (vierkant met pijl omhoog).",
        "Scroll omlaag en tik op \u201CZet op beginscherm\u201D.",
        "Tik op \u201CVoeg toe\u201D. Tabac Luxe verschijnt als app op uw beginscherm."
      ],
      androidTitle: "Tabac Luxe installeren",
      androidSteps: [
        "Tik op het browsermenu (drie stippen rechtsboven).",
        "Tik op \u201CApp installeren\u201D of \u201CToevoegen aan startscherm\u201D.",
        "Tik op \u201CInstalleren\u201D om te bevestigen."
      ]
    },
    pl: {
      title: "Zainstaluj Tabac Luxe",
      body: "Zapisz cenniki i kalkulator celny w telefonie. Tylko 18+.",
      install: "Zainstaluj",
      dismiss: "P\u00f3\u017aniej",
      close: "Zamknij",
      iosTitle: "Dodaj Tabac Luxe do ekranu pocz\u0105tkowego",
      iosSteps: [
        "Dotknij Udost\u0119pnij w Safari (kwadrat ze strza\u0142k\u0105 w g\u00f3r\u0119).",
        "Przewi\u0144 w d\u00f3\u0142 i dotknij \u201EDo ekranu pocz\u0105tkowego\u201D.",
        "Dotknij \u201EDodaj\u201D. Tabac Luxe pojawi si\u0119 jak aplikacja."
      ],
      androidTitle: "Zainstaluj Tabac Luxe",
      androidSteps: [
        "Dotknij menu przegl\u0105darki (trzy kropki w prawym g\u00f3rnym rogu).",
        "Dotknij \u201EZainstaluj aplikacj\u0119\u201D lub \u201EDodaj do ekranu g\u0142\u00f3wnego\u201D.",
        "Dotknij \u201EZainstaluj\u201D, aby potwierdzi\u0107."
      ]
    }
  };

  function strings() {
    var lang = (document.documentElement.lang || "en").slice(0, 2).toLowerCase();
    return STRINGS[lang] || STRINGS.en;
  }

  function storageGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* private mode */ }
  }

  // Age gate: never show the install button before age verification
  // is confirmed. index.html sets sessionStorage tl_adult to 1.
  function ageVerified() {
    try { return window.sessionStorage.getItem("tl_adult") === "1"; } catch (e) { return false; }
  }

  function isStandalone() {
    return window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
  }

  function isIOS() {
    var ua = window.navigator.userAgent || "";
    // iPadOS 13+ reports as Macintosh but has touch points.
    return /iPhone|iPad|iPod/i.test(ua) ||
      (/Macintosh/i.test(ua) && window.navigator.maxTouchPoints > 1);
  }

  function dismissedRecently() {
    var at = parseInt(storageGet(DISMISS_KEY) || "0", 10);
    return at > 0 && (Date.now() - at) < DISMISS_DAYS * 24 * 60 * 60 * 1000;
  }

  var deferredPrompt = null;
  var bar = null;
  var modal = null;
  var lastFocus = null;

  function rememberDismissal() {
    storageSet(DISMISS_KEY, String(Date.now()));
  }

  function hideBar() {
    if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
    bar = null;
  }

  function closeModal() {
    if (modal && modal.parentNode) modal.parentNode.removeChild(modal);
    modal = null;
    document.removeEventListener("keydown", onModalKey);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function onModalKey(event) {
    if (event.key === "Escape") closeModal();
  }

  function showInstructions() {
    var t = strings();
    var ios = isIOS();
    closeModal();
    lastFocus = document.activeElement;

    modal = document.createElement("div");
    modal.className = "tl-pwa-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", ios ? t.iosTitle : t.androidTitle);

    var steps = (ios ? t.iosSteps : t.androidSteps).map(function (step, i) {
      return "<li><span class=\"tl-pwa-step-num\">" + (i + 1) + "</span><span></span></li>";
    }).join("");

    modal.innerHTML =
      "<div class=\"tl-pwa-backdrop\" data-tl-close></div>" +
      "<div class=\"tl-pwa-sheet\">" +
        "<button type=\"button\" class=\"tl-pwa-x\" data-tl-close aria-label=\"" + t.close + "\">&times;</button>" +
        "<img class=\"tl-pwa-icon\" src=\"/icons/icon-192.png\" alt=\"\" width=\"48\" height=\"48\">" +
        "<h2></h2><ol class=\"tl-pwa-steps\">" + steps + "</ol>" +
        "<button type=\"button\" class=\"tl-pwa-btn\" data-tl-close>" + t.close + "</button>" +
      "</div>";

    modal.querySelector("h2").textContent = ios ? t.iosTitle : t.androidTitle;
    var items = modal.querySelectorAll(".tl-pwa-steps li span:last-child");
    (ios ? t.iosSteps : t.androidSteps).forEach(function (step, i) {
      items[i].textContent = step;
    });

    modal.addEventListener("click", function (event) {
      if (event.target.closest("[data-tl-close]")) closeModal();
    });
    document.addEventListener("keydown", onModalKey);
    document.body.appendChild(modal);
    var closeBtn = modal.querySelector(".tl-pwa-sheet .tl-pwa-btn");
    if (closeBtn) closeBtn.focus();
  }

  function install() {
    if (!ageVerified()) return;
    if (isStandalone()) { hideBar(); return; }
    if (deferredPrompt) {
      var promptEvent = deferredPrompt;
      deferredPrompt = null; // a prompt event can only be used once
      promptEvent.prompt();
      promptEvent.userChoice.then(function (choice) {
        if (choice && choice.outcome === "accepted") {
          storageSet(INSTALLED_KEY, "1");
          hideBar();
        } else {
          rememberDismissal();
          hideBar();
        }
      }).catch(function () { hideBar(); });
    } else {
      // iOS (no install API) or Android before the browser offers the prompt.
      showInstructions();
    }
  }

  function showBar() {
    if (!ageVerified()) { window.setTimeout(showBar, 500); return; }
    if (bar || isStandalone() || storageGet(INSTALLED_KEY) === "1") return;
    if (dismissedRecently()) return;
    // On non-iOS, only show when the browser has actually offered install.
    if (!isIOS() && !deferredPrompt) return;

    var t = strings();
    bar = document.createElement("div");
    bar.className = "tl-pwa-bar";
    bar.setAttribute("role", "region");
    bar.setAttribute("aria-label", t.title);
    bar.innerHTML =
      "<img class=\"tl-pwa-icon\" src=\"/icons/icon-192.png\" alt=\"\" width=\"40\" height=\"40\">" +
      "<div class=\"tl-pwa-text\"><strong></strong><span></span></div>" +
      "<button type=\"button\" class=\"tl-pwa-btn\" data-tl-install></button>" +
      "<button type=\"button\" class=\"tl-pwa-x\" data-tl-dismiss aria-label=\"" + t.dismiss + "\">&times;</button>";
    bar.querySelector("strong").textContent = t.title;
    bar.querySelector(".tl-pwa-text span").textContent = t.body;
    bar.querySelector("[data-tl-install]").textContent = t.install;

    bar.querySelector("[data-tl-install]").addEventListener("click", install);
    bar.querySelector("[data-tl-dismiss]").addEventListener("click", function () {
      rememberDismissal();
      hideBar();
    });
    document.body.appendChild(bar);
  }

  function injectStyles() {
    if (document.getElementById("tl-pwa-styles")) return;
    var style = document.createElement("style");
    style.id = "tl-pwa-styles";
    style.textContent = [
      ".tl-pwa-bar{position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:9998;",
      "display:flex;align-items:center;gap:10px;max-width:520px;margin:0 auto;padding:12px 14px;",
      "background:#1e2a38;color:#fffaf6;border:1px solid rgba(255,250,246,.25);border-radius:14px;",
      "box-shadow:0 10px 32px rgba(0,0,0,.35);font-family:system-ui,-apple-system,'Segoe UI',sans-serif}",
      ".tl-pwa-icon{border-radius:10px;flex:0 0 auto}",
      ".tl-pwa-text{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px}",
      ".tl-pwa-text strong{font-size:15px;line-height:1.25}",
      ".tl-pwa-text span{font-size:13px;line-height:1.35;opacity:.85}",
      ".tl-pwa-btn{flex:0 0 auto;background:#c9a45c;color:#1e2a38;border:0;border-radius:10px;",
      "padding:10px 16px;font-size:15px;font-weight:700;cursor:pointer;min-height:44px}",
      ".tl-pwa-btn:focus-visible,.tl-pwa-x:focus-visible{outline:3px solid #fffaf6;outline-offset:2px}",
      ".tl-pwa-x{flex:0 0 auto;background:transparent;color:inherit;border:0;font-size:24px;",
      "line-height:1;cursor:pointer;min-width:44px;min-height:44px;padding:0}",
      ".tl-pwa-modal{position:fixed;inset:0;z-index:9999;font-family:system-ui,-apple-system,'Segoe UI',sans-serif}",
      ".tl-pwa-backdrop{position:absolute;inset:0;background:rgba(10,16,24,.6)}",
      ".tl-pwa-sheet{position:absolute;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));",
      "max-width:480px;margin:0 auto;background:#fffaf6;color:#1e2a38;border-radius:16px;",
      "padding:22px 20px 20px;box-shadow:0 16px 44px rgba(0,0,0,.4)}",
      ".tl-pwa-sheet .tl-pwa-x{position:absolute;top:6px;right:6px;color:#1e2a38}",
      ".tl-pwa-sheet h2{font-size:19px;line-height:1.3;margin:12px 40px 14px 0}",
      ".tl-pwa-steps{list-style:none;margin:0 0 18px;padding:0;display:flex;flex-direction:column;gap:12px}",
      ".tl-pwa-steps li{display:flex;gap:10px;align-items:flex-start;font-size:15px;line-height:1.45}",
      ".tl-pwa-step-num{flex:0 0 auto;width:24px;height:24px;border-radius:50%;background:#1e2a38;",
      "color:#fffaf6;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center}",
      ".tl-pwa-sheet .tl-pwa-btn{width:100%}",
      "@media (prefers-reduced-motion:no-preference){",
      ".tl-pwa-bar{animation:tl-pwa-up .35s ease-out}.tl-pwa-sheet{animation:tl-pwa-up .3s ease-out}",
      "@keyframes tl-pwa-up{from{transform:translateY(16px);opacity:0}to{transform:none;opacity:1}}}",
      "@media (max-width:380px){.tl-pwa-text span{display:none}}"
    ].join("");
    document.head.appendChild(style);
  }

  function init() {
    if (isStandalone()) return;
    injectStyles();

    // One-tap install buttons placed in page content, if any.
    document.querySelectorAll("[data-pwa-install]").forEach(function (el) {
      el.addEventListener("click", function (event) {
        event.preventDefault();
        install();
      });
    });

    // iOS never fires beforeinstallprompt: show the bar (tap = instructions).
    if (isIOS()) {
      window.setTimeout(showBar, SHOW_DELAY_MS);
    }
  }

  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault(); // stop Chrome's mini-infobar; our button is the prompt
    deferredPrompt = event;
    if (document.body) {
      window.setTimeout(showBar, SHOW_DELAY_MS);
    }
  });

  function countInstall(){try{if(localStorage.getItem("tl_install_counted"))return;}catch(e){}var k="sb_publishable_O65H3nPdVW5tA-ZZ7HoiVw_gI9M-iDr";fetch("https://ujmblinyxfjvpntfkohz.supabase.co/rest/v1/app_installs",{method:"POST",keepalive:true,headers:{"apikey":k,"Authorization":"Bearer "+k,"Content-Type":"application/json","Prefer":"return=minimal"},body:JSON.stringify({platform:(navigator.userAgentData&&navigator.userAgentData.platform)||navigator.platform||"",user_agent:navigator.userAgent.slice(0,300),language:navigator.language||"",page_path:location.pathname})}).then(function(r){if(r.ok){try{localStorage.setItem("tl_install_counted","1");}catch(e){}}}).catch(function(){});} window.addEventListener("appinstalled", function () { countInstall();
    storageSet(INSTALLED_KEY, "1");
    deferredPrompt = null;
    hideBar();
    closeModal();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  // Manual control for page buttons / testing.
  window.TabacLuxePWAInstall = {
    install: install,
    show: function () { injectStyles(); showBar(); },
    reset: function () {
      try {
        window.localStorage.removeItem(DISMISS_KEY);
        window.localStorage.removeItem(INSTALLED_KEY);
      } catch (e) { /* ignore */ }
    }
  };
})();
