// 1. Automatic Footer Year
const yearSpan = document.querySelector('#current-year');
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// 2. Dark / Light Mode Toggle (Saved across pages via localStorage)
const themeToggle = document.querySelector("#theme-toggle");
const body = document.body;
const isRomanian = document.documentElement.lang.toLowerCase().startsWith("ro");

function updateToggleText(isDark) {
  if (!themeToggle) return;
  if (isRomanian) {
    themeToggle.textContent = isDark ? "Alb" : "Negru";
  } else {
    themeToggle.textContent = isDark ? "Light" : "Dark";
  }
}

// Check saved theme on page load
const isInitialDark = localStorage.getItem("gazeta-theme") !== "light";
if (isInitialDark) {
  body.classList.add("dark-mode");
}
updateToggleText(isInitialDark);

// Toggle theme on click
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    const isDark = body.classList.contains("dark-mode");
    localStorage.setItem("gazeta-theme", isDark ? "dark" : "light");
    updateToggleText(isDark);
  });
}

// 3. Reading Time Estimator (Runs only on lesson pages with #article-content)
const article = document.querySelector("#article-content");
const timeSpan = document.querySelector("#reading-time");
if (article && timeSpan) {
  const words = article.textContent.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / 200);
  timeSpan.textContent = `${minutes} min (${words} cuvinte / words)`;
}