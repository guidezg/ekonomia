import { byId, setText } from "./dom.js";
import { icon } from "./icons.js";
import { sound } from "./sound.js";

// One <dialog> element shows every dialog in the game.
const dialog = byId("dialog");
const body = byId("dialog-body");
const footer = byId("dialog-footer");

let current = null;

/**
 * @param {object} options
 * @param {string} options.title
 * @param {string} options.body HTML of the content.
 * @param {{label: string, primary?: boolean, keepOpen?: boolean, onSelect?: Function}[]} [options.actions]
 *   Footer buttons. Each one closes the dialog and then calls onSelect, or only
 *   calls onSelect with the button if keepOpen is set.
 * @param {string} [options.className]
 * @param {() => void} [options.onClose] Called when the player dismisses the dialog.
 * @param {string} [options.focus] Selector of the element to focus. Defaults to the main button.
 */
export function openDialog(options) {
  current = options;
  dialog.className = options.className ?? "";
  const focusedLabel = footer.contains(document.activeElement) ? document.activeElement.textContent : null;
  setText("dialog-title", options.title);
  body.innerHTML = options.body;

  footer.replaceChildren(
    ...(options.actions ?? []).map((action) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = action.primary ? "button primary" : "button";
      button.textContent = action.label;
      button.addEventListener("click", () => {
        sound.playClick();
        button.focus(); // Safari does not focus a button when it is clicked.
        if (action.keepOpen) {
          action.onSelect(button);
        } else if (action.onSelect) {
          hideDialog();
          action.onSelect();
        } else {
          closeDialog();
        }
      });
      return button;
    })
  );
  footer.hidden = footer.childElementCount === 0;

  if (!dialog.open) dialog.showModal();
  body.scrollTop = 0;

  // Keep the focus on buttons such as "Next" when they replace the content.
  const sameButton = [...footer.children].find((button) => button.textContent === focusedLabel);
  const target = options.focus ? body.querySelector(options.focus) : sameButton ?? footer.querySelector(".primary");
  (target ?? byId("dialog-close")).focus({ preventScroll: true });
}

function hideDialog() {
  current = null;
  dialog.close();
}

export function closeDialog() {
  const onClose = current?.onClose;
  hideDialog();
  onClose?.();
}

export function isDialogOpen() {
  return dialog.open;
}

byId("dialog-close").innerHTML = icon("close");
byId("dialog-close").addEventListener("click", () => {
  sound.playClick();
  closeDialog();
});

// The browser can close the dialog itself, for example with Escape.
dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeDialog();
});
dialog.addEventListener("close", () => {
  if (current && !dialog.open) closeDialog();
});
