// Turns the tools listed under each role into buttons. Picking one highlights
// that tool in every role that used it. Without JavaScript they stay plain text.

const HINT = "Pick a tool to see every role where I used it.";

function createToolButton(item) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = item.textContent;
  item.replaceChildren(button);
  return button;
}

export function initToolFilter(root) {
  if (!root) return;

  const status = root.querySelector("[data-tool-status]");
  const toolLists = [...root.querySelectorAll("[data-tools]")];
  const buttons = toolLists.flatMap((list) => {
    list.classList.add("is-interactive");
    return [...list.children].map(createToolButton);
  });

  function selectTool(tool) {
    const matches = buttons.filter((button) => button.textContent === tool);
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(matches.includes(button)));
    });
    status.textContent = tool
      ? `I used ${tool} in ${matches.length} of ${toolLists.length} roles.`
      : HINT;
  }

  root.addEventListener("click", (event) => {
    const button = event.target.closest("[data-tools] button");
    if (!button) return;
    const isSelected = button.getAttribute("aria-pressed") === "true";
    selectTool(isSelected ? null : button.textContent);
  });

  selectTool(null);
  status.hidden = false;
}
