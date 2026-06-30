function initHeader() {
  const burgerButton = document.querySelector(".header__burger");
  const headerNav = document.querySelector(".header__nav");

  if (!burgerButton || !headerNav || burgerButton.dataset.initialized === "true") {
    return;
  }

  burgerButton.dataset.initialized = "true";
  burgerButton.addEventListener("click", () => {
    const isOpen = headerNav.classList.toggle("header__nav--open");
    burgerButton.classList.toggle("header__burger--active", isOpen);
    burgerButton.setAttribute("aria-expanded", String(isOpen));
    burgerButton.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
  });
}

window.initHeader = initHeader;
document.addEventListener("DOMContentLoaded", initHeader);
