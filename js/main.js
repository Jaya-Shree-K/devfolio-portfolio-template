document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.getElementById("themeToggle");

  if (!toggleBtn) {
    console.error("Theme toggle button not found");
    return;
  }

  toggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("light");

    toggleBtn.textContent = document.body.classList.contains("light")
      ? "🌞"
      : "🌙";
  });
});