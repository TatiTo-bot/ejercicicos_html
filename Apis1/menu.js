document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".dropdown-btn");

  buttons.forEach(btn => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      const menu = this.nextElementSibling;

      // Cerrar otros submenús
      document.querySelectorAll(".dropdown-btn").forEach(otherBtn => {
        if (otherBtn !== this) {
          otherBtn.classList.remove("active");
          const otherMenu = otherBtn.nextElementSibling;
          if (otherMenu && otherMenu.classList.contains("dropdown-menu")) {
            otherMenu.classList.remove("active");
          }
        }
      });

      // Mostrar u ocultar el submenú actual
      this.classList.toggle("active");
      if (menu && menu.classList.contains("dropdown-menu")) {
        menu.classList.toggle("active");
      }
    });
  });

  // Cerrar todo al hacer clic fuera
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".navbar")) {
      document.querySelectorAll(".dropdown-btn").forEach(btn => btn.classList.remove("active"));
      document.querySelectorAll(".dropdown-menu").forEach(menu => menu.classList.remove("active"));
    }
  });
});
