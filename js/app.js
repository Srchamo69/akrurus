(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const homeView = $("homeView"), browserView = $("browserView");
  const searchInput = $("searchInput"), addressInput = $("addressInput");
  const frame = $("webFrame"), tabsElement = $("tabs");
  const MAX_TABS = 8;
  let tabs = [];
  let activeId = null;
  let nextId = 1;

  function destination(raw) {
    const value = raw.trim();
    if (!value) return null;
    const isUrl = /^https?:\/\//i.test(value) ||
      (/^[a-z\d-]+(\.[a-z\d-]+)+(\/[^\s]*)?$/i.test(value) && !/\s/.test(value));
    if (!isUrl) return "https://www.google.com/search?q=" + encodeURIComponent(value);
    try {
      const url = new URL(/^https?:\/\//i.test(value) ? value : "https://" + value);
      return ["http:", "https:"].includes(url.protocol) ? url.href : null;
    } catch { return null; }
  }
  function titleFor(url) {
    try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return "Nueva pestaña"; }
  }
  function activeTab() { return tabs.find(t => t.id === activeId) || null; }

  function renderTabs() {
    tabsElement.replaceChildren();
    for (const tab of tabs) {
      const button = document.createElement("button");
      button.className = "tab" + (tab.id === activeId ? " active" : "");
      button.type = "button";
      button.title = tab.url || "Nueva pestaña";
      const title = document.createElement("span");
      title.className = "tab-title";
      title.textContent = tab.title;
      const close = document.createElement("span");
      close.className = "tab-close";
      close.textContent = "×";
      close.setAttribute("role", "button");
      close.setAttribute("aria-label", "Cerrar pestaña");
      close.addEventListener("click", event => { event.stopPropagation(); closeTab(tab.id); });
      button.append(title, close);
      button.addEventListener("click", () => activateTab(tab.id));
      tabsElement.append(button);
    }
  }

  function activateTab(id) {
    const tab = tabs.find(t => t.id === id);
    if (!tab) return;
    activeId = id;
    homeView.classList.add("hidden");
    browserView.classList.remove("hidden");
    addressInput.value = tab.url || "";
    // Only one iframe exists at a time to keep memory and CPU use low.
    if (frame.dataset.tabId !== String(id) || frame.src !== (tab.url || "about:blank")) {
      frame.dataset.tabId = String(id);
      frame.src = tab.url || "about:blank";
    }
    renderTabs();
  }

  function openTab(url = "") {
    if (tabs.length >= MAX_TABS) {
      alert("Has alcanzado el máximo de 8 pestañas. Cierra una para continuar.");
      return;
    }
    const tab = { id: nextId++, url, title: url ? titleFor(url) : "Nueva pestaña", back: [], forward: [] };
    tabs.push(tab);
    activateTab(tab.id);
  }

  function navigate(raw, push = true) {
    const url = destination(raw);
    if (!url) { alert("Escribe una dirección web válida o una búsqueda."); return; }
    let tab = activeTab();
    if (!tab) { openTab(url); return; }
    if (push && tab.url && tab.url !== url) tab.back.push(tab.url);
    if (push) tab.forward = [];
    tab.url = url;
    tab.title = titleFor(url);
    addressInput.value = url;
    frame.dataset.tabId = String(tab.id);
    frame.src = url;
    renderTabs();
  }

  function closeTab(id) {
    const index = tabs.findIndex(t => t.id === id);
    if (index < 0) return;
    const wasActive = activeId === id;
    tabs.splice(index, 1);
    if (!tabs.length) { activeId = null; frame.src = "about:blank"; browserView.classList.add("hidden"); homeView.classList.remove("hidden"); return; }
    if (wasActive) activateTab(tabs[Math.max(0, index - 1)].id);
    else renderTabs();
  }

  function goHome() {
    tabs = [];
    activeId = null;
    frame.src = "about:blank";
    frame.dataset.tabId = "";
    browserView.classList.add("hidden");
    homeView.classList.remove("hidden");
    history.replaceState({}, "", "/akrurus/home");
    searchInput.focus();
  }

  $("searchForm").addEventListener("submit", e => { e.preventDefault(); const url = destination(searchInput.value); if (url) openTab(url); });
  $("addressForm").addEventListener("submit", e => { e.preventDefault(); navigate(addressInput.value); });
  document.querySelectorAll(".shortcut").forEach(b => b.addEventListener("click", () => openTab(b.dataset.url)));
  $("newTabButton").addEventListener("click", () => openTab());
  $("homeButton").addEventListener("click", goHome);
  $("homeToolbarButton").addEventListener("click", goHome);
  $("externalButton").addEventListener("click", () => { const t = activeTab(); if (t?.url) window.open(t.url, "_blank", "noopener,noreferrer"); });
  $("reloadButton").addEventListener("click", () => { const t = activeTab(); if (t?.url) frame.src = t.url; });
  $("backButton").addEventListener("click", () => { const t = activeTab(); if (t?.back.length) { t.forward.push(t.url); t.url = t.back.pop(); t.title = titleFor(t.url); activateTab(t.id); } });
  $("forwardButton").addEventListener("click", () => { const t = activeTab(); if (t?.forward.length) { t.back.push(t.url); t.url = t.forward.pop(); t.title = titleFor(t.url); activateTab(t.id); } });
  $("dismissNotice").addEventListener("click", () => $("frameNotice").classList.add("hidden"));

  // Keep the top-level address at the app home route; tab state is memory-only.
  if (location.pathname !== "/akrurus/home") history.replaceState({}, "", "/akrurus/home");
  openTab(); // Start with one blank browser tab.
})();
