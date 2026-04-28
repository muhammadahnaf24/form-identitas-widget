(function () {
  const currentScript = document.currentScript;
  const base = currentScript.src.substring(
    0,
    currentScript.src.lastIndexOf("/"),
  );

  fetch(base + "/version.json", { cache: "no-store" })
    .then((r) => r.json())
    .then((data) => {
      const version = data.version;

      // Load css
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = base + "/form-identitas-widget.css?v=" + version;
      document.head.appendChild(css);

      // Load js
      const script = document.createElement("script");
      script.src = base + "/form-identitas-widget.iife.js?v=" + version;
      document.body.appendChild(script);
    });
})();
