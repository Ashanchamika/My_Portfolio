const projectBtn = document.getElementById("projectBtn");
const backBtn = document.getElementById("backBtn");
const themeToggle = document.getElementById("themeToggle");
const projects = document.getElementById("projects");
const body = document.body;
const header = document.getElementById("mainHeader");

// 🌙 Toggle light/dark theme
themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");

  themeToggle.textContent = body.classList.contains("dark")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});

// 🎬 Show Projects (with upward + zoom transition)
projectBtn.addEventListener("click", () => {
  header.classList.add("hide");

  setTimeout(() => {
    header.style.display = "none";
    projects.classList.remove("hidden");
    projects.classList.add("show");
  }, 800);
});

// ⬅ Back button (reverse animation)
backBtn.addEventListener("click", () => {
  projects.classList.remove("show");

  setTimeout(() => {
    projects.classList.add("hidden");
    header.style.display = "block";

    setTimeout(() => {
      header.classList.remove("hide");
    }, 100);
  }, 700);
});
