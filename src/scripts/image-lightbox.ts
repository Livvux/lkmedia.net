const selector = "[data-lightbox-content] img";
const interactive = "a, button, input, select, textarea, label, [role='link'], [role='button']";
let activeTrigger: HTMLAnchorElement | null = null;

function localImageURL(value: string) {
  try {
    const url = new URL(value, document.baseURI);
    if (url.origin === location.origin && /\.(svg|png|jpe?g|webp|avif|gif)$/i.test(url.pathname)) {
      return url.href;
    }
  } catch {
    // Invalid URLs keep their original, unenhanced behavior.
  }
  return null;
}

function init() {
  const dialog = document.querySelector<HTMLDialogElement>("#image-lightbox");
  const media = dialog?.querySelector(".lightbox-media");
  const status = dialog?.querySelector<HTMLElement>(".lightbox-error");
  if (!dialog || typeof dialog.showModal !== "function" || !media || !status) return;
  const expandLabel = dialog.dataset.expandLabel ?? "Enlarge image";
  let pointerStartedOutside = false;

  for (const img of document.querySelectorAll<HTMLImageElement>(selector)) {
    const source = img.getAttribute("src");
    const alt = img.alt.trim();
    if (
      !source ||
      !alt ||
      !localImageURL(source) ||
      img.closest("[aria-hidden='true'], [data-no-lightbox], nav, form")
    ) {
      continue;
    }
    const ancestor = img.closest(interactive);
    let anchor: HTMLAnchorElement;
    if (ancestor) {
      // Only image-only links to local image files; don't hijack a linked card or a download.
      if (
        !(ancestor instanceof HTMLAnchorElement) ||
        ancestor.hasAttribute("download") ||
        !localImageURL(ancestor.href) ||
        ancestor.querySelectorAll("img").length !== 1 ||
        ancestor.textContent?.trim()
      ) {
        continue;
      }
      anchor = ancestor;
    } else {
      const wrapped = img.closest("picture") ?? img;
      anchor = document.createElement("a");
      anchor.href = source;
      anchor.classList.add("lightbox-trigger--generated");
      wrapped.before(anchor);
      anchor.append(wrapped);
    }

    anchor.classList.add("lightbox-trigger");
    anchor.setAttribute("aria-haspopup", "dialog");
    if (!anchor.hasAttribute("aria-label") && !anchor.hasAttribute("aria-labelledby")) {
      anchor.setAttribute("aria-label", `${expandLabel}: ${alt}`);
    }

    anchor.addEventListener("click", (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const full = document.createElement("img");
      full.alt = alt;
      full.decoding = "async";
      full.addEventListener("error", () => {
        if (full.parentElement !== media) return;
        full.remove();
        status.textContent = dialog.dataset.errorLabel ?? "";
        status.hidden = false;
      });
      // A linked original can be a different size than its thumbnail. Use its intrinsic dimensions.
      full.src = anchor.href;
      status.hidden = true;
      media.replaceChildren(full);
      dialog.showModal();
      activeTrigger = anchor;
      event.preventDefault();
    });
  }

  dialog.addEventListener("pointerdown", (event) => {
    pointerStartedOutside = event.target === dialog;
  });
  dialog.addEventListener("click", (event) => {
    if (pointerStartedOutside && event.target === dialog) dialog.close();
    pointerStartedOutside = false;
  });
  dialog.addEventListener("close", () => {
    media.replaceChildren();
    status.hidden = true;
    activeTrigger?.focus({ preventScroll: true });
    activeTrigger = null;
  });
}

init();
