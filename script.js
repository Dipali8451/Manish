// script.js

// Navbar Toggle for Mobile
document.addEventListener("DOMContentLoaded", function () {
  const checkBtn = document.querySelector("#check");
  const navList = document.querySelector(".navbar .list");

  checkBtn.addEventListener("change", function () {
    if (checkBtn.checked) {
      navList.style.display = "flex";
    } else {
      navList.style.display = "none";
    }
  });

  // Auto-close navbar when a link is clicked (for mobile)
  document.querySelectorAll(".navbar .list a").forEach(link => {
    link.addEventListener("click", () => {
      checkBtn.checked = false;
      navList.style.display = "none";
    });
  });
});

// Smooth Scroll (if you add anchor links)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Reinitialize AOS on load
window.addEventListener('load', () => {
  if (AOS) {
    AOS.refresh();
  }
});

// (Optional) Shayari Filter Logic – future expansion
// Example: you can add buttons to filter Shayari by category
// function filterShayari(type) {
//   document.querySelectorAll(".shayari-card").forEach(card => {
//     if (card.classList.contains(type) || type === 'all') {
//       card.style.display = "inline-block";
//     } else {
//       card.style.display = "none";
//     }
//   });
// }
