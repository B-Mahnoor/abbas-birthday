const FIRST_DINNER_DATE = new Date(2024, 10, 3, 0, 0, 0); // 03-11-2024

function updateDaysTogether() {
  const counterEl = document.getElementById("daysTogether");
  const liveEl = document.getElementById("liveTogetherCountdown");

  const now = new Date();
  const diffMs = Math.max(0, now.getTime() - FIRST_DINNER_DATE.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (counterEl) {
    counterEl.textContent = `${days.toLocaleString()} Days`;
  }

  if (liveEl) {
    const pad = (n) => String(n).padStart(2, "0");
    liveEl.textContent = `${days.toLocaleString()} days · ${pad(hours)} hrs · ${pad(minutes)} min · ${pad(seconds)} sec`;
  }
}

function openHeartPage(pageId) {
  const pages = document.querySelectorAll(".page-view");
  pages.forEach((page) => {
    const isMatch = page.id === pageId;
    page.hidden = !isMatch;
    page.classList.toggle("is-open", isMatch);
  });

  const triggers = document.querySelectorAll(".heart-trigger");
  triggers.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.page === pageId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setupHeartPages() {
  document.querySelectorAll(".heart-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      openHeartPage(btn.dataset.page);
    });
  });

  document.querySelectorAll(".next-heart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openHeartPage(btn.dataset.target);
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateDaysTogether();
  setInterval(updateDaysTogether, 1000);
  setupHeartPages();
});
