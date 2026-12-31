(() => {
  const homeView = document.getElementById("homeView");
  const browserView = document.getElementById("browserView");
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");
  const addressForm = document.getElementById("addressForm");
  const addressInput = document.getElementById("addressInput");
  const webFrame = document.getElementById("webFrame");
  const frameNotice = document.getElementById("frameNotice");

  let currentUrl = "";
  let historyStack = [];
  let historyIndex = -1;

  function normalizeDestination(value) {
    const text = value.trim();
    if (!text) return null;

    // Treat common domain-like inputs as URLs; everything else is a Google search.
    const looksLikeUrl = /^(https?:\/\/)/i.test(text) ||
      (/^[\w-]+(\.[\w-]+)+(\/.*)?$/.test(text) && !/\s/.test(text));
    if (looksLikeUrl) {
      const candidate = /^https?:\/\//i.test(text) ? text : `https://${text}`;
      try {
        const url = new URL(candidate);
        if (!["http:", "https:"].includes(url.protocol)) return null;
        return url.href;
      } catch (_) {
        return null;
      }
    }
    return `https://www.google.com/search?q=${encodeURIComponent(text)}`;
  }

  function showBrowser(url, addHistory = true) {
    currentUrl = url;
    homeView.classList.add("hidden");
    browserView.classList.remove("hidden");
    addressInput.value = url;
    webFrame.src = url;
    frameNotice.style.display = "flex";

    if (addHistory) {
      historyStack = historyStack.slice(0, historyIndex + 1);
      historyStack.push(url);
      historyIndex = historyStack.length - 1;
    }
    // The browser's own navigation stays inside the iframe; the top-level route stays /akrurus/home.
  }

  function goHome() {
    webFrame.src = "about:blank";
    browserView.classList.add("hidden");
    homeView.classList.remove("hidden");
    currentUrl = "";
    searchInput.focus();
    if (location.pathname !== "/akrurus/home") {
      history.replaceState({}, "", "/akrurus/home");
    }
  }

  function navigateFrom(value) {
    const url = normalizeDestination(value);
    if (!url) {
      alert("Escribe una dirección web válida o una búsqueda.");
      return;
    }
    showBrowser(url);
  }

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    navigateFrom(searchInput.value);
  });

  addressForm.addEventListener("submit", (event) => {
    event.preventDefault();
    navigateFrom(addressInput.value);
  });

  document.querySelectorAll(".shortcut").forEach((button) => {
    button.addEventListener("click", () => showBrowser(button.dataset.url));
  });

  document.getElementById("homeButton").addEventListener("click", goHome);
  document.getElementById("homeToolbarButton").addEventListener("click", goHome);
  document.getElementById("externalButton").addEventListener("click", () => {
    if (currentUrl) window.open(currentUrl, "_blank", "noopener,noreferrer");
  });
  document.getElementById("reloadButton").addEventListener("click", () => {
    if (currentUrl) webFrame.src = currentUrl;
  });
  document.getElementById("backButton").addEventListener("click", () => {
    if (historyIndex > 0) {
      historyIndex--;
      showBrowser(historyStack[historyIndex], false);
    }
  });
  document.getElementById("forwardButton").addEventListener("click", () => {
    if (historyIndex < historyStack.length - 1) {
      historyIndex++;
      showBrowser(historyStack[historyIndex], false);
    }
  });

  webFrame.addEventListener("load", () => {
    // Cross-origin restrictions prevent reliably detecting whether a remote page rendered.
    // Keep the notice available as a reminder rather than claiming the page was blocked.
  });

  // Make direct visits to the app's canonical route work after Netlify's SPA rewrite.
  if (location.pathname !== "/akrurus/home") {
    history.replaceState({}, "", "/akrurus/home");
  }
})();
