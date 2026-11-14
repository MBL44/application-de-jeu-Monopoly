import { BANK_ID, loadGame, money, playerName, saveGame, transact, TRAVEL_BOOKINGS_KEY } from "../shared/game-state.js";

const setupScreen = document.querySelector("#setup-screen");
const gameScreen = document.querySelector("#game-screen");
const message = document.querySelector("#message");
let game = null;

function showMessage(text, success = false) {
  message.textContent = text;
  message.classList.toggle("success", success);
}

function render() {
  setupScreen.hidden = Boolean(game);
  gameScreen.hidden = !game;
  if (!game) return;

  document.querySelector("#player-count").textContent = `${game.players.length} joueurs`;
  const players = document.querySelector("#players-list");
  players.replaceChildren();
  game.players.forEach((player, index) => {
    const row = document.createElement("li");
    row.className = "standalone-row";
    const identity = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = player.name;
    const label = document.createElement("p");
    label.textContent = `Joueur ${String(index + 1).padStart(2, "0")}`;
    identity.append(name, label);
    const balance = document.createElement("span");
    balance.className = "balance";
    balance.textContent = money(player.balance);
    row.append(identity, balance);
    players.append(row);
  });

  const payer = document.querySelector("#payer");
  const receiver = document.querySelector("#receiver");
  const selectedPayer = payer.value;
  const selectedReceiver = receiver.value;
  payer.replaceChildren(new Option("Banque", BANK_ID));
  receiver.replaceChildren(new Option("Banque", BANK_ID));
  game.players.forEach((player) => {
    payer.add(new Option(`${player.name} · ${money(player.balance)}`, player.id));
    receiver.add(new Option(`${player.name} · ${money(player.balance)}`, player.id));
  });
  payer.value = [...payer.options].some((option) => option.value === selectedPayer) ? selectedPayer : BANK_ID;
  receiver.value = [...receiver.options].some((option) => option.value === selectedReceiver) ? selectedReceiver : game.players[0].id;
  if (receiver.value === payer.value && payer.value !== BANK_ID) receiver.value = BANK_ID;
  if (receiver.value === BANK_ID && payer.value === BANK_ID) receiver.value = game.players[0].id;

  const history = document.querySelector("#history-list");
  history.replaceChildren();
  [...game.history].reverse().slice(0, 30).forEach((item) => {
    const row = document.createElement("li");
    row.className = "standalone-row";
    const copy = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = `${playerName(game, item.from)} → ${playerName(game, item.to)}`;
    const description = document.createElement("p");
    description.textContent = `${item.description || "Opération"} · ${item.time || ""}`;
    copy.append(title, description);
    const amount = document.createElement("span");
    amount.className = "balance";
    amount.textContent = money(item.amount);
    row.append(copy, amount);
    history.append(row);
  });
  document.querySelector("#empty-history").hidden = game.history.length > 0;
  document.querySelector("#undo").disabled = game.history.length === 0;
}

try {
  game = loadGame();
} catch (error) {
  showMessage(`Impossible de charger la partie : ${error.message}`);
}
render();

document.querySelector("#setup-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const names = document.querySelector("#player-names").value.split(/\r?\n/).map((name) => name.trim()).filter(Boolean);
  const balance = Number(document.querySelector("#starting-balance").value);
  if (names.length < 2 || names.length > 6 || names.some((name) => name.length > 24) || new Set(names.map((name) => name.toLocaleLowerCase("fr-FR"))).size !== names.length) {
    showMessage("Saisissez entre 2 et 6 noms de joueurs uniques.");
    return;
  }
  if (!Number.isSafeInteger(balance) || balance < 0 || balance > 999999999) {
    showMessage("Saisissez un capital de départ valide.");
    return;
  }
  game = {
    players: names.map((name) => ({ id: crypto.randomUUID(), name, balance })),
    history: [],
    positions: {},
    activePlayer: 0,
    doubles: {},
    owners: {},
    buildings: {},
    boardLog: [],
  };
  game.players.forEach((player) => { game.positions[player.id] = 0; });
  try {
    saveGame(game);
    showMessage("La partie est créée et sauvegardée sur cet appareil.", true);
    render();
  } catch (error) {
    game = null;
    showMessage(`La sauvegarde a échoué : ${error.message}`);
  }
});

document.querySelector("#transaction-form").addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    transact(
      game,
      document.querySelector("#payer").value,
      document.querySelector("#receiver").value,
      Number(document.querySelector("#amount").value),
      document.querySelector("#description").value.trim(),
    );
    event.target.reset();
    showMessage("Opération enregistrée.", true);
    render();
  } catch (error) {
    showMessage(error.message);
  }
});

document.querySelector("#payer").addEventListener("change", () => {
  const receiver = document.querySelector("#receiver");
  [...receiver.options].forEach((option) => {
    option.disabled = option.value !== BANK_ID && option.value === document.querySelector("#payer").value;
  });
  if (receiver.value === document.querySelector("#payer").value && document.querySelector("#payer").value !== BANK_ID) {
    receiver.value = BANK_ID;
  }
});

document.querySelector("#undo").addEventListener("click", () => {
  if (!game || !game.history.length) return;
  const updatedGame = JSON.parse(JSON.stringify(game));
  const transaction = updatedGame.history.pop();
  updatedGame.players.forEach((player) => {
    if (transaction.changes?.[player.id]) player.balance -= transaction.changes[player.id];
  });
  if (transaction.metadata?.action === "property-purchase") delete updatedGame.owners[transaction.metadata.propertyId];
  if (transaction.metadata?.action === "property-build") updatedGame.buildings[transaction.metadata.propertyId] = transaction.metadata.previousBuilding;
  let previousBookings = null;
  try {
    if (transaction.metadata?.action === "travel-booking") {
      previousBookings = localStorage.getItem(TRAVEL_BOOKINGS_KEY);
      const savedBookings = previousBookings ? JSON.parse(previousBookings) : [];
      if (!Array.isArray(savedBookings)) throw new Error("Les réservations sauvegardées sont invalides.");
      const updatedBookings = savedBookings.filter((booking) => booking.id !== transaction.metadata.bookingId);
      localStorage.setItem(TRAVEL_BOOKINGS_KEY, JSON.stringify(updatedBookings));
    }
    saveGame(updatedGame);
  } catch (error) {
    if (previousBookings !== null) {
      try {
        localStorage.setItem(TRAVEL_BOOKINGS_KEY, previousBookings);
      } catch (restoreError) {
        showMessage(`L'annulation a échoué (${error.message}) et la réservation n'a pas pu être restaurée (${restoreError.message}).`);
        return;
      }
    }
    showMessage(`La sauvegarde a échoué : ${error.message}`);
    return;
  }
  game = updatedGame;
  showMessage("Dernière opération annulée.", true);
  render();
});

document.querySelector("#new-game").addEventListener("click", () => {
  if (!window.confirm("Terminer cette partie et effacer ses données locales ?")) return;
  try {
    saveGame(null);
    game = null;
    showMessage("La partie a été effacée.", true);
    render();
  } catch (error) {
    showMessage(`Impossible d'effacer la partie : ${error.message}`);
  }
});
