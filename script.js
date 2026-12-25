
document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mobileNav = document.getElementById("mobileNav");
  const navOverlay = document.getElementById("navOverlay");
  const navClose = document.getElementById("navClose");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Header scroll state
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 15);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Mobile navigation
  if (!menuToggle || !mobileNav || !navOverlay || !navClose) return;

  let lastFocusedElement = null;

  const openMenu = () => {
    lastFocusedElement = document.activeElement;

    mobileNav.classList.add("active");
    navOverlay.classList.add("active");
    document.body.classList.add("menu-open");

    mobileNav.removeAttribute("inert");
    mobileNav.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close navigation");

    navClose.focus();
  };

  const closeMenu = (restoreFocus = true) => {
    mobileNav.classList.remove("active");
    navOverlay.classList.remove("active");
    document.body.classList.remove("menu-open");

    mobileNav.setAttribute("inert", "");
    mobileNav.setAttribute("aria-hidden", "true");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

    if (restoreFocus && lastFocusedElement) {
      lastFocusedElement.focus();
    }
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navClose.addEventListener("click", () => closeMenu());
  navOverlay.addEventListener("click", () => closeMenu());

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu(false);
    });
  });

  // Escape key and focus containment
  document.addEventListener("keydown", (event) => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    if (!isOpen) return;

    if (event.key === "Escape") {
      closeMenu();
      menuToggle.focus();
      return;
    }

    if (event.key === "Tab") {
      const focusable = mobileNav.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Close drawer when returning to desktop layout
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      if (isOpen) closeMenu(false);
    }
  });
});
