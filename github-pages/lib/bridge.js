/* Confluence Cosmology: the link between an explorer and the guided hub.
   Include it after the page's own script. It
     - announces {source:"cc-explorer", type:"ready"} to the parent once the page has loaded;
     - applies {target:"cc-explorer", type:"preset", settings} sent by the hub;
     - exposes CCBridge.hash (URLSearchParams of the page's #hash) for start-up presets.
   postMessage works between file:// pages too, so the hub no longer embeds copies of the explorers.

   Preset semantics (unchanged from the old hub):
     key "pause": value is the id of a play button; it is clicked only if its label says Pause.
     BUTTON with value true/false: clicked if its "on" class differs from the value.
     checkbox: checked = value, then a change event.
     select: value, then a change event.  range/number: value, then an input event.
   A missing id is skipped with a warning; the rest of the preset is still applied. */
"use strict";
(function () {
  const inHub = window.parent !== window;
  const send = msg => { if (inHub) window.parent.postMessage(Object.assign({ source: "cc-explorer" }, msg), "*"); };

  function apply(settings) {
    const missing = [];
    for (const [id, value] of Object.entries(settings || {})) {
      const el = document.getElementById(id === "pause" ? value : id);
      if (!el) { missing.push(id === "pause" ? value : id); continue; }
      if (id === "pause") { if (/pause/i.test(el.textContent)) el.click(); continue; }
      if (el.tagName === "BUTTON") {
        if (typeof value === "boolean") { if (el.classList.contains("on") !== value) el.click(); }
        else if (value === "click") el.click();
        continue;
      }
      if (el.type === "checkbox") el.checked = !!value; else el.value = value;
      el.dispatchEvent(new Event(el.type === "range" || el.type === "number" ? "input" : "change", { bubbles: true }));
    }
    if (missing.length) console.warn("[cc-bridge] preset ids not found:", missing.join(", "));
    return missing;
  }

  window.addEventListener("message", e => {
    const d = e.data;
    if (!d || d.target !== "cc-explorer") return;
    if (d.type === "preset") send({ type: "applied", id: d.id, missing: apply(d.settings) });
  });

  window.CCBridge = { apply, hash: new URLSearchParams(location.hash.slice(1)), inHub };
  if (inHub) document.documentElement.classList.add("in-hub");
  if (document.readyState === "complete") send({ type: "ready" });
  else window.addEventListener("load", () => send({ type: "ready" }));
})();
