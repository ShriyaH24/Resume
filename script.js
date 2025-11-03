// jQuery fade-in effect on page load
$(document).ready(function() {
  $("section").hide().fadeIn(800);
});

// Highlight active navigation link
window.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop();
  const links = document.querySelectorAll("nav a");
  links.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active-link");
    }
  });
});
