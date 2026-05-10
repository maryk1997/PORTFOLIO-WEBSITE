// script.js

// DARK / LIGHT MODE
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Load saved theme
if (localStorage.getItem("theme") === "light") {
  body.classList.add("light-mode");
  themeToggle.innerHTML = `<i class="bi bi-sun-fill"></i>`;
}

// Toggle theme
themeToggle.addEventListener("click", () => {
  body.classList.toggle("light-mode");

  if (body.classList.contains("light-mode")) {
    localStorage.setItem("theme", "light");
    themeToggle.innerHTML = `<i class="bi bi-sun-fill"></i>`;
  } else {
    localStorage.setItem("theme", "dark");
    themeToggle.innerHTML = `<i class="bi bi-moon-stars-fill"></i>`;
  }
});


// NAVBAR BACKGROUND ON SCROLL
const navbar = document.querySelector(".custom-nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.padding = "12px 0";
    navbar.style.background = "rgba(10,10,20,0.92)";
  } else {
    navbar.style.padding = "18px 0";
    navbar.style.background = "rgba(10,10,20,0.75)";
  }
});


// ACTIVE NAV LINK
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");

    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});


// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
  ".glass-card, .section-header"
);

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach(element => {
    const boxTop = element.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      element.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// TYPING EFFECT HERO TITLE
const heroText = document.querySelector(".hero-tag");

const words = [
  "Account Manager",
  "Business Development",
  "Web Developer",
  "Digital Creator"
];

let wordIndex = 0;

setInterval(() => {
  heroText.style.opacity = "0";

  setTimeout(() => {
    heroText.innerHTML = words[wordIndex];
    heroText.style.opacity = "1";

    wordIndex++;

    if (wordIndex >= words.length) {
      wordIndex = 0;
    }
  }, 300);

}, 2500);


// PARALLAX EFFECT
window.addEventListener("mousemove", (e) => {

  const blur1 = document.querySelector(".blur1");
  const blur2 = document.querySelector(".blur2");

  let x = e.clientX / window.innerWidth;
  let y = e.clientY / window.innerHeight;

  blur1.style.transform =
    `translate(${x * 40}px, ${y * 40}px)`;

  blur2.style.transform =
    `translate(-${x * 40}px, -${y * 40}px)`;

});


// SMOOTH FADE-IN FOR PAGE
window.addEventListener("load", () => {
  document.body.style.opacity = "1";
});


// MOBILE MENU CLOSE AFTER CLICK
const navItems = document.querySelectorAll(".nav-link");
const navbarCollapse = document.querySelector(".navbar-collapse");

navItems.forEach(item => {
  item.addEventListener("click", () => {

    if (navbarCollapse.classList.contains("show")) {

      new bootstrap.Collapse(navbarCollapse).hide();
    }
  });
});