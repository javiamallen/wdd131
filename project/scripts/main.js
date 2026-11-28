function initNavigation() {
  const toggleButton = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("site-nav");

  if (!toggleButton || !navMenu) return;

  toggleButton.addEventListener("click", () => {
    const isExpanded = navMenu.classList.toggle("open");
    toggleButton.setAttribute("aria-expanded", `${isExpanded}`);
    toggleButton.innerHTML = isExpanded ? "&times;" : "&#9776;";
  });
}

function initFooterDates() {
  const yearEl = document.getElementById("currentyear");
  const modifiedEl = document.getElementById("lastModified");

  if (yearEl) {
    yearEl.textContent = `${new Date().getFullYear()}`;
  }

  if (modifiedEl) {
    modifiedEl.textContent = `Last Modified: ${document.lastModified}`;
  }
}

initNavigation();
initFooterDates();