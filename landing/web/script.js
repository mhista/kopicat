/* ══════════════════════════════════════════════════════════
   kopicat landing — script.js
   Exposes helper functions called by the Dart/Jaspr bundle
   via JS interop. DOM manipulation & state live in Dart.
   ══════════════════════════════════════════════════════════ */

const DOWNLOAD_URL = "#"; // Set to Chrome Web Store URL once live

/* ── Helper functions Dart calls via @JS ────────────────── */

// Read the registration email input value
window._getRegEmail = function () {
  return (document.getElementById("regEmail") || {}).value || "";
};

// Kick off the scroll-reveal IntersectionObserver after Jaspr renders
window._initScrollReveal = function () {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => io.observe(el));
};

// Wire install links to the extension download URL
window._wireInstallLinks = function () {
  document.querySelectorAll("[data-install]").forEach((a) => {
    a.setAttribute("href", DOWNLOAD_URL);
  });
};
