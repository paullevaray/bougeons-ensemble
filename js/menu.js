// Menu repliable sur smartphone. Sans JavaScript, le menu reste simplement affiché.
document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded", function () {
  var bouton = document.querySelector(".bouton-menu");
  var menu = document.querySelector(".menu");
  bouton.addEventListener("click", function () {
    var ouvert = menu.classList.toggle("ouvert");
    bouton.setAttribute("aria-expanded", ouvert);
  });
});
