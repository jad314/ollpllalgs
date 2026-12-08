const rowColors = ["black", "yellow", "green"];
const storageKey = "oll-trainer:case-color:";
const statusLabels = {
  black: "Haven't learned yet",
  yellow: "Learning",
  green: "Finished learning",
};

function applyRowColor(row, color) {
  const colorIndex = rowColors.indexOf(color);
  if (colorIndex === -1) {
    return false;
  }

  row.dataset.colorIndex = String(colorIndex);
  row.dataset.color = color;
  row.setAttribute(
    "aria-label",
    `OLL case ${row.dataset.case}. Status: ${statusLabels[color]}. Press Enter or Space to change status.`
  );
  return true;
}

function saveRowColor(row, color) {
  try {
    window.localStorage.setItem(`${storageKey}${row.dataset.case}`, color);
  } catch (error) {
    console.error(`Could not save the color for OLL case ${row.dataset.case}.`, error);
  }
}

function cycleRowColor(row) {
  const nextIndex = (Number(row.dataset.colorIndex) + 1) % rowColors.length;
  const color = rowColors[nextIndex];

  applyRowColor(row, color);
  saveRowColor(row, color);
  updateProgressCounts();
}

function updateProgressCounts() {
  const counts = { black: 0, yellow: 0, green: 0 };

  document.querySelectorAll(".oll-table tbody tr").forEach((row) => {
    if (Object.prototype.hasOwnProperty.call(counts, row.dataset.color)) {
      counts[row.dataset.color] += 1;
    }
  });

  Object.entries(counts).forEach(([color, count]) => {
    document.getElementById(`count-${color}`).textContent = String(count);
  });
}

document.querySelectorAll(".oll-table tbody tr").forEach((row) => {
  try {
    const savedColor = window.localStorage.getItem(`${storageKey}${row.dataset.case}`);
    const color = savedColor === "#10131a" ? "black" : savedColor;
    if (color === null || !applyRowColor(row, color)) {
      if (color !== null) {
        console.warn(`Ignoring invalid saved color for OLL case ${row.dataset.case}.`);
      }
      applyRowColor(row, "black");
    }
  } catch (error) {
    console.error(`Could not restore the color for OLL case ${row.dataset.case}.`, error);
    applyRowColor(row, "black");
  }

  row.addEventListener("click", () => cycleRowColor(row));
  row.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      cycleRowColor(row);
    }
  });
});

updateProgressCounts();
