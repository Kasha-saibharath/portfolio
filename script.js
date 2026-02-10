// Greeting (optional)
window.addEventListener("DOMContentLoaded", () => {
  const hours = new Date().getHours();
  const greeting = hours < 12 ? "Good Morning" :
                   hours < 18 ? "Good Afternoon" : "Good Evening";
  console.log(`${greeting}, Saibharath!`);
});

// Dark mode
document.getElementById("darkModeToggle").onclick = () => {
  document.body.classList.toggle("dark-mode");
};

// Scroll to top
const scrollTopBtn = document.getElementById("scrollTopBtn");
window.onscroll = function () {
  scrollTopBtn.style.display = (window.scrollY > 400) ? "block" : "none";
};
scrollTopBtn.onclick = function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");

function reveal() {
  for (let el of reveals) {
    const top = el.getBoundingClientRect().top;
    const visible = 150;
    if (top < window.innerHeight - visible) {
      el.classList.add("active");
    } else {
      el.classList.remove("active");
    }
  }
}
window.addEventListener("scroll", reveal);

// Typing animation
const typingText = document.getElementById("typingText");
const roles = ["Full Stack Developer", "Java Developer", "React Enthusiast"];
let roleIndex = 0;
let charIndex = 0;

function type() {
  if (!typingText) return;
  if (charIndex < roles[roleIndex].length) {
    typingText.textContent += roles[roleIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, 100);
  } else {
    setTimeout(erase, 1500);
  }
}

function erase() {
  if (charIndex > 0) {
    typingText.textContent = roles[roleIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, 50);
  } else {
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(type, 300);
  }
}

document.addEventListener("DOMContentLoaded", type);
