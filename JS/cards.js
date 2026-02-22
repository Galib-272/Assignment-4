// Handles Interview, Rejected, and Delete button clicks on any card
document.addEventListener("click", function (e) {
  const card = e.target.closest(".job-card");
  if (!card) return;

  const intBtn = e.target.closest(".btn-interview");
  const rejBtn = e.target.closest(".btn-reject");
  const delBtn = e.target.closest(".btn-delete");

  // Grabs the badge element
  const chip = card.querySelector(".meta-chip");

  // Toggles interview status on the card
  if (intBtn) {
    const wasActive = intBtn.classList.contains("active");
    card.classList.remove("has-interview", "has-rejected");
    card.querySelector(".btn-interview").classList.remove("active");
    card.querySelector(".btn-reject").classList.remove("active");
    if (!wasActive) {
      card.classList.add("has-interview");
      intBtn.classList.add("active");
      chip.textContent = "Interview";
      chip.classList.remove("chip-rejected");
      chip.classList.add("chip-interview");
    } else {
      chip.textContent = "Not Applied";
      chip.classList.remove("chip-interview", "chip-rejected");
    }
  }

  // Toggles rejected status on the card
  if (rejBtn) {
    const wasActive = rejBtn.classList.contains("active");
    card.classList.remove("has-interview", "has-rejected");
    card.querySelector(".btn-interview").classList.remove("active");
    card.querySelector(".btn-reject").classList.remove("active");
    if (!wasActive) {
      card.classList.add("has-rejected");
      rejBtn.classList.add("active");
      chip.textContent = "Rejected";
      chip.classList.remove("chip-interview");
      chip.classList.add("chip-rejected");
    } else {
      chip.textContent = "Not Applied";
      chip.classList.remove("chip-interview", "chip-rejected");
    }
  }

  // Removes the card from the page
  if (delBtn) {
    card.remove();
  }

  updateCounts();
  applyTabFilter();
});