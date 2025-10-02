const toggle = document.getElementById("nav-toggle");
const menu = document.getElementById("nav-menu");


toggle.addEventListener("click", function() {
  menu.classList.toggle("show-menu");
});


const links = document.querySelectorAll(".nav__link");
links.forEach(function(link) {
  link.addEventListener("click", function() {
    menu.classList.remove("show-menu");
  });
});