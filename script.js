// LOADER

window.addEventListener("load", () => {

  document.querySelector(".loader").classList.add("hide");

});

// MOBILE MENU

const menuBtn = document.getElementById("menu-btn");

const navbar = document.getElementById("navbar");

menuBtn.onclick = () => {

  navbar.classList.toggle("active");

};

// HEADER SHADOW

window.addEventListener("scroll", () => {

  navbar.classList.remove("active");

});