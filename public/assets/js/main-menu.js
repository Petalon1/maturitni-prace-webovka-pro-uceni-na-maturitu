const tabButtons = document.querySelectorAll("[data-tab]");
const pageTitle = document.querySelector("#page-title");

function activateTab(button) {
  const tab = button.dataset.tab;
  const label = button.querySelector(".nav-label");
  if (!pageTitle || !label) return;

  tabButtons.forEach((item) => {
    const active = item === button;
    item.classList.toggle("is-active", active);
    if (active) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });

  pageTitle.textContent = label.textContent.trim();
  history.replaceState(null, "", `#${tab}`);
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => activateTab(button));
});

const initialTab = Array.from(tabButtons).find(
  (button) => button.dataset.tab === window.location.hash.slice(1)
);
if (initialTab) activateTab(initialTab);
