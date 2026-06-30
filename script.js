const items = [
  { name: "Asmodeus", modifier: 1, class: "" },
  { name: "Mephistopheles", modifier: -1, class: "slow" },
  { name: "Baalzebul", modifier: 2, class: "" },
  { name: "Glasya", modifier: 3, class: "fast" },
  { name: "Levistus", modifier: -2, class: "slow" },
  { name: "Fierna", modifier: 4, class: "fast" },
  { name: "Mammon", modifier: 5, class: "fast" },
  { name: "Dispater", modifier: 0, class: "" },
  { name: "Zariel", modifier: 3, class: "fast" },
];

const tableBody = document.getElementById("item-table-body");
const shuffleBtn = document.getElementById("shuffle-btn");

function rollD20() {
  return Math.floor(Math.random() * 20) + 1;
}

function renderTable(list) {
  tableBody.textContent = "";

  list.forEach((item, index) => {
    const row = document.createElement("tr");

    const rankCell = document.createElement("td");
    rankCell.className = "rank-cell";
    rankCell.textContent = String(index + 1);

    const nameCell = document.createElement("td");
    nameCell.textContent = item.name;
    if (item.class) {
      nameCell.className = item.class;
    }

    const rollCell = document.createElement("td");
    rollCell.className = "roll-cell";
    rollCell.textContent = item.roll !== undefined ? String(item.roll) : "-";

    row.append(rankCell, nameCell, rollCell);
    tableBody.appendChild(row);
  });
}

function shuffleByD20() {
  const rolled = items.map((item, originalIndex) => ({
    ...item,
    rawRoll: rollD20(),
    roll: 0,
    originalIndex,
  }));

  rolled.forEach((item) => {
    item.roll = item.rawRoll + item.modifier;
  });

  // Highest total first; ties use unmodified d20 roll, then original order.
  rolled.sort((a, b) => {
    if (b.roll !== a.roll) {
      return b.roll - a.roll;
    }
    if (b.rawRoll !== a.rawRoll) {
      return b.rawRoll - a.rawRoll;
    }
    return a.originalIndex - b.originalIndex;
  });

  items.length = 0;
  items.push(...rolled.map(({ originalIndex, rawRoll, ...rest }) => rest));

  renderTable(items);
}

shuffleBtn.addEventListener("click", shuffleByD20);
renderTable(items);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("Service worker registration failed:", error);
    });
  });
}
