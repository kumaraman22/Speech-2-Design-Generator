// Example placeholder for future interactivity
document.addEventListener('DOMContentLoaded', () => {
  console.log('Navbar and Hero Section Loaded Successfully!');
});


// Horizontal scroll drag
const container = document.getElementById("cardContainer");
let isDown = false;
let startX;
let scrollLeft;

container.addEventListener("mousedown", (e) => {
  isDown = true;
  container.classList.add("active");
  startX = e.pageX - container.offsetLeft;
  scrollLeft = container.scrollLeft;
});

container.addEventListener("mouseleave", () => {
  isDown = false;
  container.classList.remove("active");
});

container.addEventListener("mouseup", () => {
  isDown = false;
  container.classList.remove("active");
});

container.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - container.offsetLeft;
  const walk = (x - startX) * 2; // scroll-fast
  container.scrollLeft = scrollLeft - walk;
});


// .hero-section {
//   position: relative;
//   z-index: 1; /* puts text above animated shapes */
// }



  firebase.auth().onAuthStateChanged(user => {
    if (!user) {
      window.location.href = "/login-signup.html";
    }
  });

