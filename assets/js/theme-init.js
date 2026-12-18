// Apply saved theme or browser default (prefers-color-scheme) before first paint.
(function () {
  var ink = null;
  try {
    var savedInk = localStorage.getItem("cv-ink");
    if (savedInk === "paper" || savedInk === "charcoal") ink = savedInk;
  } catch (_) {}

  if (!ink && window.matchMedia) {
    ink = window.matchMedia("(prefers-color-scheme: dark)").matches ? "charcoal" : "paper";
  }

  var resolved = ink === "charcoal" ? "charcoal" : "paper";
  document.documentElement.dataset.ink = resolved;

  var metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = resolved === "paper" ? "#F5F2EB" : "#171614";
})();
