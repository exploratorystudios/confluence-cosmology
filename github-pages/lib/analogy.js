// In the hub the teaching card already shows the analogy for the selected chapter.
(() => {
  if (window.parent !== window) return;
  const chapter = document.currentScript.dataset.chapter;
  const source = document.getElementById("src");
  const shares = new URLSearchParams(location.hash.slice(1)).get("analogy") === "some";
  const section = document.createElement("details");
  section.className = "about chapter-analogy";
  const summary = document.createElement("summary");
  summary.textContent = "Analogies";
  const title = document.createElement("strong");
  const example = document.createElement("p");
  const activity = document.createElement("p");
  section.append(summary, title, example, activity);
  function showAnalogy() {
    let id = chapter;
    if (chapter === "turn" && source.value === "gauss") id = "modes";
    if (chapter === "inv") id = ({ bounce: "bnc", pinch: shares ? "some" : "pinch", inv: "inv" })[source.value] || chapter;
    [title.textContent, example.textContent, activity.textContent] = chapterAnalogies[id];
  }
  showAnalogy();
  source?.addEventListener("change", showAnalogy);
  const heading = document.querySelector("h1");
  (heading.closest("header") || heading).after(section);
})();
