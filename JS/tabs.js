// Active tab tracker: "all", "interview", or "rejected"
let currentTab = "all";
// Shows/hides cards based on active tab, and toggles the empty state
function applyTabFilter() {
  let visibleCount = 0;
  document.querySelectorAll(".job-card").forEach((card) => {
    card.style.display = "flex";
    if (currentTab === "interview" && !card.classList.contains("has-interview"))
      card.style.display = "none";
    if (currentTab === "rejected" && !card.classList.contains("has-rejected"))
      card.style.display = "none";
    if (card.style.display !== "none") visibleCount++;
  });
  document.getElementById("empty-state").style.display =
    visibleCount === 0 ? "flex" : "none";
}
// Switching the active tab, filtering cards, and updating counts
function switchTab(tab) {
  currentTab = tab;
  applyTabFilter();
  document
    .querySelectorAll(".tab-btn")
    .forEach((btn) => btn.classList.remove("active"));
  document.getElementById("tab-" + tab).classList.add("active");
  updateCounts();
}
