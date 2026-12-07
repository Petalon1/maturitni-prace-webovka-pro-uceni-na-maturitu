const tabButtons = document.querySelectorAll("[data-tab]");
const pageTitle = document.querySelector("#page-title");

function activateTab(button) {
  if (!pageTitle) return;

  tabButtons.forEach((tab) => {
    const isActive = tab === button;
    tab.classList.toggle("is-active", isActive);

    if (isActive) {
      tab.setAttribute("aria-current", "page");
    } else {
      tab.removeAttribute("aria-current");
    }
  });

  const label = button.querySelector(".nav-label");
  if (!label) return;

  pageTitle.textContent = label.textContent ?? "";
  history.replaceState(null, "", `#${button.dataset.tab}`);
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => activateTab(button));
});

const initialTab = Array.from(tabButtons).find(
  (button) => button.dataset.tab === window.location.hash.slice(1),
);

if (initialTab) activateTab(initialTab);
