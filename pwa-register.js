/* Register the offline service worker. No push, no prompts, no tracking. */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/service-worker.js", { scope: "/" })
      .catch(() => { /* offline support is progressive enhancement only */ });
  });
}
