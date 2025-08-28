function toggleMenu() {
  const menu = document.getElementById("hidden-links");
  menu.classList.toggle("active");
}

// Fermer le menu en cliquant en dehors
document.addEventListener("click", function (event) {
  const menu = document.getElementById("hidden-links");
  const menuButton = document.querySelector(".menu-button");

  if (!menuButton.contains(event.target) && !menu.contains(event.target)) {
    menu.classList.remove("active");
  }
});
