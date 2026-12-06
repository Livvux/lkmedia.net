// Kopieren-Tasten der Tools: `data-copy` nennt die id des Elements mit dem Text.
document.addEventListener("click", async (event) => {
  const button = event.target instanceof Element ? event.target.closest("[data-copy]") : null;
  if (!(button instanceof HTMLButtonElement)) return;
  const source = document.getElementById(button.dataset.copy ?? "");
  if (!source) return;
  try {
    await navigator.clipboard.writeText(source.textContent ?? "");
    const label = button.textContent;
    button.textContent = button.dataset.done ?? label;
    setTimeout(() => {
      button.textContent = label;
    }, 1600);
  } catch {
    // Ohne Zugriff auf die Zwischenablage den Text markieren: Strg+C genügt dann.
    getSelection()?.selectAllChildren(source);
  }
});
