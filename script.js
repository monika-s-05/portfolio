// Navbar scroll effect
window.addEventListener("scroll", function () {
  document
    .getElementById("navbar")
    .classList.toggle("scrolled", window.scrollY > 50);
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document
      .querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// Reveal animation
function reveal() {
  let reveals = document.querySelectorAll(".reveal");

  reveals.forEach((el) => {
    let windowHeight = window.innerHeight;
    let elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", reveal);

// Typing effect
const text = [
  "Aspiring Full Stack Developer",
  "Frontend Enthusiast",
  "JavaScript Learner",
];
let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function type() {
  let display = document.querySelector(".typing");
  currentText = text[index];

  if (!isDeleting) {
    display.textContent = currentText.substring(0, charIndex++);
    if (charIndex > currentText.length) {
      isDeleting = true;
      setTimeout(type, 1000);
      return;
    }
  } else {
    display.textContent = currentText.substring(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      index = (index + 1) % text.length;
    }
  }
  setTimeout(type, isDeleting ? 50 : 100);
}

type();
