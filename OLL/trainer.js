const rowColors = ["#10131a", "yellow", "green"];
const storageKey = "oll-trainer:case-color:";

function applyRowColor(row, color) {
  const colorIndex = rowColors.indexOf(color);
  if (colorIndex === -1) {
    return false;
  }

  row.dataset.colorIndex = String(colorIndex);
  row.dataset.color = color;
  row.setAttribute(
    "aria-label",
    `OLL case ${row.dataset.case}, highlighted ${color}. Press Enter or Space to change color.`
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
}

document.querySelectorAll(".oll-table tbody tr").forEach((row) => {
  try {
    const savedColor = window.localStorage.getItem(`${storageKey}${row.dataset.case}`);
    if (savedColor !== null && !applyRowColor(row, savedColor)) {
      console.warn(`Ignoring invalid saved color for OLL case ${row.dataset.case}.`);
    }
  } catch (error) {
    console.error(`Could not restore the color for OLL case ${row.dataset.case}.`, error);
  }

  row.addEventListener("click", () => cycleRowColor(row));
  row.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      cycleRowColor(row);
    }
  });
});
