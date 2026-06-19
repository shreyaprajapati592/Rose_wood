const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".header-btm");
const headerIcon = document.querySelector(".header-icon");
const cartInfo = document.querySelector(".cart-info");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");

  if (navMenu.classList.contains("active")) {
    document.body.classList.add("no-scroll");
    navMenu.appendChild(headerIcon);
    headerIcon.style.display = "flex";
  } else {
    document.body.classList.remove("no-scroll");
    cartInfo.appendChild(headerIcon);
    headerIcon.style.display = "none";
  }
});

$(document).ready(function () {
  // Open / toggle search
  $(".search_toggle").on("click", function (e) {
    e.preventDefault();
    e.stopPropagation();

    $(".search-icon form").addClass("active");
    $(".search-icon input[type='search']").focus();
  });

  // Close ONLY when close button is clicked
  $(".search_close_btn").on("click", function (e) {
    e.preventDefault();
    e.stopPropagation();

    $(".search-icon form").removeClass("active");
    $(".search-icon input[type='search']").val("");
  });
});
