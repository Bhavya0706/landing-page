const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const servicesBtn = document.getElementById("servicesBtn");
const dropdownMenu = document.getElementById("dropdownMenu");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

servicesBtn.addEventListener("click", (event) => {
  event.preventDefault();
  dropdownMenu.classList.toggle("show");
});

document.addEventListener("click", (event) => {
  if (!servicesBtn.contains(event.target) && !dropdownMenu.contains(event.target)) {
    dropdownMenu.classList.remove("show");
  }
});

const allLinks = document.querySelectorAll(".nav-links a");

allLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (!link.id.includes("servicesBtn")) {
      navLinks.classList.remove("active");
      dropdownMenu.classList.remove("show");
    }
  });
});