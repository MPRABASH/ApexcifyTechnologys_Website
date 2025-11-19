// Mobile menu toggle functionality
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Mouse follower animation
const mouseFollower = document.getElementById("mouse-follower");
window.addEventListener("mousemove", (e) => {
  mouseFollower.style.left = `${e.clientX}px`;
  mouseFollower.style.top = `${e.clientY}px`;
});

window.addEventListener("mousedown", () => {
  mouseFollower.style.background = "rgba(68, 170, 255, 0.9)";
});

window.addEventListener("mouseup", () => {
  mouseFollower.style.background = "rgba(68, 170, 255, 0.6)";
});
