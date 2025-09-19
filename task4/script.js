// =============================
// Task-4 Homepage Script
// =============================

// Highlight active nav link
document.querySelectorAll(".navbar ul li a").forEach(link => {
  if (link.href === window.location.href) {
    link.classList.add("active");
  }
});

// Smooth scroll (optional if you add sections)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Typing effect for Hero Title
const heroText = document.querySelector(".hero h1");
if (heroText) {
  const text = heroText.textContent;
  heroText.textContent = "";
  let i = 0;

  function typeEffect() {
    if (i < text.length) {
      heroText.textContent += text.charAt(i);
      i++;
      setTimeout(typeEffect, 80);
    }
  }
  typeEffect();
}

// Dark Mode Toggle
function toggleDark(){
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark"));
}

// Load preference
if(localStorage.getItem("darkMode") === "true"){
  document.body.classList.add("dark");
}
