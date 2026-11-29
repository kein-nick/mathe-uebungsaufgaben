(function () {
  const TEACHER_KEY = "mathe-lehrer";

  function teacherStored() {
    try {
      return localStorage.getItem(TEACHER_KEY) === "1";
    } catch {
      return false;
    }
  }

  function storeTeacher(on) {
    try {
      if (on) localStorage.setItem(TEACHER_KEY, "1");
      else localStorage.removeItem(TEACHER_KEY);
    } catch {
      /* Auswahl bleibt nur für diesen Seitenaufruf. */
    }
  }

  function isPracticePage() {
    return /\/klasse-[1-6]\/uebungen\/?$/.test(location.pathname);
  }

  function teacherHref(raw) {
    let url;
    try {
      url = new URL(raw, location.origin);
    } catch {
      return null;
    }
    if (url.origin !== location.origin) return null;
    const info = url.pathname.match(/^\/klasse-([1-6])\/?$/);
    if (info) {
      if (url.search) return null;
      return `/klasse-${info[1]}/uebungen?unterricht=1`;
    }
    if (!/^\/klasse-[1-6]\/uebungen\/?$/.test(url.pathname)) return null;
    url.searchParams.set("unterricht", "1");
    const path = url.pathname.replace(/\/$/, "");
    const query = url.searchParams.toString();
    return path + (query ? `?${query}` : "") + url.hash;
  }

  function applyTeacherLinks(on) {
    document.querySelectorAll("a[href]").forEach((anchor) => {
      if (!anchor.dataset.plainHref) {
        anchor.dataset.plainHref = anchor.getAttribute("href");
      }
      const plain = anchor.dataset.plainHref;
      if (!on) {
        anchor.setAttribute("href", plain);
        return;
      }
      const next = teacherHref(plain);
      if (next) anchor.setAttribute("href", next);
    });
  }

  function openTeacherPage(on) {
    const params = new URLSearchParams(location.search);
    if (!isPracticePage() || params.has("start")) return false;
    const hasMode = params.get("unterricht") === "1";
    if (on === hasMode) return false;
    if (on) params.set("unterricht", "1");
    else params.delete("unterricht");
    const query = params.toString();
    location.assign(location.pathname + (query ? `?${query}` : "") + location.hash);
    return true;
  }

  const params = new URLSearchParams(location.search);
  if (params.has("start")) return;

  let on = teacherStored();
  if (params.get("unterricht") === "1") {
    on = true;
    storeTeacher(true);
  }
  if (on && isPracticePage() && params.get("unterricht") !== "1") {
    params.set("unterricht", "1");
    location.replace(`${location.pathname}?${params.toString()}${location.hash}`);
    return;
  }

  const bar = document.createElement("div");
  bar.className = "teacher-switch";
  bar.innerHTML = `
    <label class="teacher-switch-label">
      <input id="teacher-switch-input" type="checkbox" />
      <span class="teacher-switch-track" aria-hidden="true"><span class="teacher-switch-thumb"></span></span>
      <span>Ich bin Lehrer</span>
    </label>
  `;
  const header = document.querySelector(".site-header");
  if (header) header.insertAdjacentElement("afterend", bar);
  else document.body.prepend(bar);

  const input = bar.querySelector("#teacher-switch-input");
  function paint(active) {
    input.checked = active;
    bar.classList.toggle("is-on", active);
    applyTeacherLinks(active);
  }
  paint(on);
  input.addEventListener("change", () => {
    const active = input.checked;
    storeTeacher(active);
    paint(active);
    openTeacherPage(active);
  });
})();

(function () {
  const THIS_SITE = "mathe-testen.de";
  const MAX_GRADE = 6;
  const SITES = {
    "deutsch-testen.de": "deutsch-testen.de",
    "www.deutsch-testen.de": "deutsch-testen.de",
    "mathe-testen.de": "mathe-testen.de",
    "www.mathe-testen.de": "mathe-testen.de",
  };

  if (new URLSearchParams(location.search).has("start")) return;

  function readUrl(raw) {
    const text = String(raw || "").trim();
    if (!text) return null;
    try {
      return new URL(text);
    } catch {
      /* Der Text ist selbst keine Adresse. */
    }
    const match = text.match(/https?:\/\/[^\s<>"']+/i);
    if (!match) return null;
    try {
      return new URL(match[0].replace(/[),.;]+$/, ""));
    } catch {
      return null;
    }
  }

  function sheetPath(url) {
    let path = url.pathname;
    if (path.endsWith("/index.html")) path = path.slice(0, -"/index.html".length) || "/";
    if (path.endsWith(".html")) path = path.slice(0, -".html".length);
    if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
    return path;
  }

  function checkLink(raw) {
    const url = readUrl(raw);
    if (!url || (url.protocol !== "http:" && url.protocol !== "https:")) {
      return { message: "Link ungültig!" };
    }
    const site = SITES[url.hostname.toLowerCase()];
    if (!site) return { message: "Link ungültig!" };
    if (site !== THIS_SITE) {
      return { message: `Link ungültig! Dieser Link ist für ${site}` };
    }
    const path = sheetPath(url);
    const grade = Number((path.match(/^\/klasse-([1-9])\/uebungen$/) || [])[1]);
    if (!grade || grade > MAX_GRADE || !url.searchParams.get("start")) {
      return { message: "Link ungültig!" };
    }
    return { href: path + url.search + url.hash };
  }

  const panel = document.createElement("div");
  panel.className = "teacher-link";
  panel.innerHTML = `
    <div class="teacher-link-inner">
      <button type="button" class="teacher-link-open">Link von einem Lehrer erhalten?</button>
      <form class="teacher-link-form" hidden>
        <label>
          Link einfügen
          <input type="text" name="link" autocomplete="off" spellcheck="false" placeholder="https://…" />
        </label>
        <button type="submit">Aufgaben öffnen</button>
        <p class="teacher-link-status" aria-live="polite"></p>
      </form>
    </div>
  `;
  const anchor = document.querySelector(".teacher-switch") || document.querySelector(".site-header");
  if (anchor) anchor.insertAdjacentElement("afterend", panel);
  else document.body.prepend(panel);

  const openButton = panel.querySelector(".teacher-link-open");
  const form = panel.querySelector("form");
  const field = panel.querySelector("input");
  const status = panel.querySelector(".teacher-link-status");
  openButton.addEventListener("click", () => {
    form.hidden = false;
    openButton.hidden = true;
    field.focus();
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const result = checkLink(field.value);
    if (result.href) {
      status.textContent = "";
      location.assign(result.href);
      return;
    }
    status.textContent = result.message;
  });
})();

(function () {
  const DISMISS_KEY = "mathe-pwa-install-dismissed";
  const DISMISS_DAYS = 5;
  const SHOW_DELAY_MS = 2500;

  const banner = document.getElementById("install-banner");
  const iosDialog = document.getElementById("install-ios-dialog");
  const installAction = document.getElementById("install-action");
  const installDismiss = document.getElementById("install-dismiss");
  const iosClose = document.getElementById("install-ios-close");

  if (!banner || !installAction || !installDismiss) {
    return;
  }

  let deferredPrompt = null;

  function isStandalone() {
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      window.matchMedia("(display-mode: fullscreen)").matches ||
      window.navigator.standalone === true
    );
  }

  function isIOS() {
    const ua = window.navigator.userAgent;
    if (/iPad|iPhone|iPod/.test(ua)) {
      return true;
    }
    return window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1;
  }

  function wasDismissed() {
    try {
      const raw = localStorage.getItem(DISMISS_KEY);
      if (!raw) {
        return false;
      }
      if (raw === "1") {
        localStorage.removeItem(DISMISS_KEY);
        return false;
      }
      const dismissedAt = Number(raw);
      if (!Number.isFinite(dismissedAt)) {
        return false;
      }
      const dismissMs = DISMISS_DAYS * 24 * 60 * 60 * 1000;
      if (Date.now() - dismissedAt >= dismissMs) {
        localStorage.removeItem(DISMISS_KEY);
        return false;
      }
      return true;
    } catch {
      return false;
    }
  }

  function rememberDismissed() {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
  }

  function hasInstallManifest() {
    return document.querySelector('link[rel="manifest"]') !== null;
  }

  function canShowInstallHint() {
    if (isStandalone() || wasDismissed()) {
      return false;
    }
    return Boolean(deferredPrompt || isIOS() || hasInstallManifest());
  }

  function showBanner() {
    if (!canShowInstallHint()) {
      return;
    }
    banner.classList.remove("is-hidden");
  }

  function hideBanner() {
    banner.classList.add("is-hidden");
  }

  function openIosDialog() {
    if (!iosDialog) {
      return;
    }
    if (typeof iosDialog.showModal === "function") {
      iosDialog.showModal();
    }
  }

  function closeIosDialog() {
    if (!iosDialog || !iosDialog.open) {
      return;
    }
    iosDialog.close();
  }

  function scheduleInstallHint() {
    if (wasDismissed() || isStandalone()) {
      return;
    }
    window.setTimeout(showBanner, SHOW_DELAY_MS);
  }

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    if (!wasDismissed() && !isStandalone()) {
      scheduleInstallHint();
    }
  });

  scheduleInstallHint();

  installAction.addEventListener("click", async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      try {
        await deferredPrompt.userChoice;
      } catch {
        /* ignore */
      }
      deferredPrompt = null;
      hideBanner();
      return;
    }

    if (isIOS()) {
      openIosDialog();
      return;
    }

    hideBanner();
  });

  installDismiss.addEventListener("click", () => {
    rememberDismissed();
    hideBanner();
    closeIosDialog();
  });

  if (iosClose) {
    iosClose.addEventListener("click", closeIosDialog);
  }

  if (iosDialog) {
    iosDialog.addEventListener("click", (event) => {
      if (event.target === iosDialog) {
        closeIosDialog();
      }
    });
  }

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        /* Offline-Modus optional; Seite bleibt ohne SW nutzbar */
      });
    });
  }
})();
