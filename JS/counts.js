// Updates all stat cards and the jobs count pill
function updateCounts() {
  const total = document.querySelectorAll(".job-card").length;
  const interview = document.querySelectorAll(".job-card.has-interview").length;
  const rejected = document.querySelectorAll(".job-card.has-rejected").length;

  document.getElementById("count-total").textContent = total;
  document.getElementById("count-interview").textContent = interview;
  document.getElementById("count-rejected").textContent = rejected;

  let visibleCount = total;
  if (currentTab === "interview") visibleCount = interview;
  if (currentTab === "rejected") visibleCount = rejected;

  if (currentTab === "all") {
    document.getElementById("section-count-pill").textContent = total + " Jobs";
  } else {
    document.getElementById("section-count-pill").textContent = visibleCount + " of " + total + " Jobs";
  }
}