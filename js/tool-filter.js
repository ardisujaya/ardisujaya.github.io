// Lets visitors pick a tool and see which roles used it. The buttons are built
// from the tool lists already in the HTML, so a new tool only needs adding there.

function createButton(tool) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = tool;
  button.setAttribute("aria-pressed", "false");
  return button;
}

export function initToolFilter(root) {
  if (!root) return;

  const filter = root.querySelector("[data-tool-filter]");
  const buttonList = filter.querySelector("[data-tool-buttons]");
  const status = filter.querySelector("[data-tool-status]");

  const roles = [...root.querySelectorAll("[data-role]")].map((element) => ({
    element,
    tools: [...element.querySelectorAll("[data-tools] li")],
  }));
  const toolNames = new Set(
    roles.flatMap(({ tools }) => tools.map((item) => item.textContent)),
  );
  const buttons = [...toolNames].map(createButton);
  let selectedTool = null;

  function render() {
    let matchCount = 0;

    roles.forEach(({ element, tools }) => {
      const match = tools.find((item) => item.textContent === selectedTool);
      tools.forEach((item) => item.classList.toggle("is-match", item === match));
      element.classList.toggle("is-dimmed", selectedTool !== null && !match);
      if (match) matchCount += 1;
    });

    buttons.forEach((button) => {
      const isSelected = button.textContent === selectedTool;
      button.setAttribute("aria-pressed", String(isSelected));
    });

    status.textContent = selectedTool
      ? `Used ${selectedTool} in ${matchCount} of ${roles.length} roles.`
      : "";
  }

  buttonList.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const tool = button.textContent;
    selectedTool = tool === selectedTool ? null : tool;
    render();
  });

  buttonList.append(...buttons);
  filter.hidden = false;
}
