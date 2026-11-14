import { loadGame } from "../shared/game-state.js";

const CASES_KEY = "monopoly-authority-cases-v1";
const message = document.querySelector("#message");
let game = null;
let cases = [];

function showMessage(text, success = false) {
  message.textContent = text;
  message.classList.toggle("success", success);
}

function renderPlayers() {
  const select = document.querySelector("#player");
  const selected = select.value;
  select.replaceChildren();
  if (!game) {
    select.add(new Option("Créez une partie dans MONOPOLY Banque", ""));
    select.disabled = true;
    return;
  }
  select.disabled = false;
  game.players.forEach((player) => select.add(new Option(player.name, player.id)));
  if (game.players.some((player) => player.id === selected)) select.value = selected;
}

function renderCases() {
  const list = document.querySelector("#cases-list");
  list.replaceChildren();
  cases.forEach((item) => {
    const row = document.createElement("li");
    row.className = "standalone-row";
    const content = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = `${item.market} · ${item.playerName}`;
    const details = document.createElement("p");
    details.textContent = item.details;
    const reference = document.createElement("p");
    reference.textContent = `${item.reference} · ${item.date}`;
    content.append(title, details, reference);
    const status = document.createElement("span");
    status.className = "status-chip";
    status.textContent = item.status;
    row.append(content, status);
    list.append(row);
  });
  document.querySelector("#case-count").textContent = String(cases.length);
  document.querySelector("#empty-cases").hidden = cases.length > 0;
}

try {
  game = loadGame();
  const saved = localStorage.getItem(CASES_KEY);
  cases = saved ? JSON.parse(saved) : [];
  if (!Array.isArray(cases)) throw new Error("Les dossiers sauvegardés sont invalides.");
} catch (error) {
  showMessage(`Impossible de charger les données : ${error.message}`);
}
renderPlayers();
renderCases();

document.querySelector("#declaration-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const player = game?.players.find((item) => item.id === document.querySelector("#player").value);
  const market = document.querySelector("#market").value;
  const details = document.querySelector("#details").value.trim();
  if (!player || !market || !details) {
    showMessage("Créez une partie et complétez les champs du dossier.");
    return;
  }
  const year = new Date().getFullYear();
  const sequence = String(cases.length + 1).padStart(4, "0");
  const item = {
    reference: `DM-${year}-${sequence}`,
    market,
    playerName: player.name,
    playerId: player.id,
    details,
    status: "Enregistré · simulation",
    date: new Date().toLocaleDateString("fr-FR"),
  };
  try {
    cases.unshift(item);
    localStorage.setItem(CASES_KEY, JSON.stringify(cases));
    event.target.reset();
    renderCases();
    showMessage(`Dossier ${item.reference} enregistré localement.`, true);
  } catch (error) {
    cases.shift();
    showMessage(`La sauvegarde du dossier a échoué : ${error.message}`);
  }
});
