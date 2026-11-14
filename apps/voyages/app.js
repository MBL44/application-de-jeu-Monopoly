import { loadGame, money, transact, TRAVEL_BOOKINGS_KEY } from "../shared/game-state.js";

const OFFERS = [
  { id: "escale-paris", title: "Escapade parisienne", place: "Paris, France", nights: 2, price: 180, tag: "Séjour citadin" },
  { id: "train-lyon", title: "Cap sur Lyon", place: "Lyon, France", nights: 1, price: 120, tag: "Escale en train" },
  { id: "weekend-cote", title: "Week-end en bord de mer", place: "Côte d'Azur, France", nights: 3, price: 260, tag: "Coup de cœur" },
];
const message = document.querySelector("#message");
let game = null;
let bookings = [];

function showMessage(text, success = false) {
  message.textContent = text;
  message.classList.toggle("success", success);
}

function renderOffers() {
  const list = document.querySelector("#travel-list");
  const offerSelect = document.querySelector("#offer");
  const selected = offerSelect.value;
  list.replaceChildren();
  offerSelect.replaceChildren(new Option("Choisir un séjour", ""));
  OFFERS.forEach((offer) => {
    const card = document.createElement("article");
    card.className = "travel-offer panel";
    const art = document.createElement("div");
    art.className = "travel-offer-art";
    const body = document.createElement("div");
    body.className = "travel-offer-body";
    const tag = document.createElement("span");
    tag.className = "travel-place";
    tag.textContent = `${offer.tag} · ${offer.place}`;
    const title = document.createElement("h2");
    title.textContent = offer.title;
    const meta = document.createElement("p");
    meta.textContent = `${offer.nights} nuit${offer.nights > 1 ? "s" : ""} · ${money(offer.price)}`;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "quiet-button";
    button.textContent = "Choisir ce séjour →";
    button.addEventListener("click", () => {
      offerSelect.value = offer.id;
      updateTotal();
      document.querySelector("#booking-form").scrollIntoView({ behavior: "smooth", block: "center" });
    });
    body.append(tag, title, meta, button);
    card.append(art, body);
    list.append(card);
    offerSelect.add(new Option(`${offer.title} · ${money(offer.price)}`, offer.id));
  });
  if (OFFERS.some((offer) => offer.id === selected)) offerSelect.value = selected;
}

function renderPlayers() {
  const select = document.querySelector("#traveler");
  const selected = select.value;
  select.replaceChildren();
  if (!game) {
    select.add(new Option("Créez une partie dans MONOPOLY Banque", ""));
    select.disabled = true;
    return;
  }
  select.disabled = false;
  game.players.forEach((player) => select.add(new Option(`${player.name} · ${money(player.balance)}`, player.id)));
  if (game.players.some((player) => player.id === selected)) select.value = selected;
}

function renderBookings() {
  const list = document.querySelector("#bookings-list");
  list.replaceChildren();
  bookings.forEach((booking) => {
    const row = document.createElement("li");
    row.className = "standalone-row";
    const details = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = booking.offerTitle;
    const meta = document.createElement("p");
    meta.textContent = `${booking.playerName} · ${booking.date} · ${booking.nights} nuit${booking.nights > 1 ? "s" : ""}`;
    details.append(title, meta);
    const price = document.createElement("span");
    price.className = "balance";
    price.textContent = money(booking.price);
    row.append(details, price);
    list.append(row);
  });
  document.querySelector("#empty-bookings").hidden = bookings.length > 0;
}

function updateTotal() {
  const offer = OFFERS.find((item) => item.id === document.querySelector("#offer").value);
  document.querySelector("#booking-total").textContent = offer ? `Total fictif : ${money(offer.price)}` : "Sélectionnez un séjour.";
}

try {
  game = loadGame();
  const saved = localStorage.getItem(TRAVEL_BOOKINGS_KEY);
  bookings = saved ? JSON.parse(saved) : [];
  if (!Array.isArray(bookings)) throw new Error("Les réservations sauvegardées sont invalides.");
} catch (error) {
  showMessage(`Impossible de charger les données : ${error.message}`);
}
renderOffers();
renderPlayers();
renderBookings();
updateTotal();

document.querySelector("#offer").addEventListener("change", updateTotal);
document.querySelector("#booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const player = game?.players.find((item) => item.id === document.querySelector("#traveler").value);
  const offer = OFFERS.find((item) => item.id === document.querySelector("#offer").value);
  if (!player || !offer) {
    showMessage("Créez une partie et choisissez un joueur ainsi qu'un séjour.");
    return;
  }
  const booking = {
    id: crypto.randomUUID(),
    offerId: offer.id,
    offerTitle: offer.title,
    playerId: player.id,
    playerName: player.name,
    price: offer.price,
    nights: offer.nights,
    date: new Date().toLocaleDateString("fr-FR"),
  };
  const previousBookings = bookings;
  try {
    bookings = [booking, ...bookings];
    localStorage.setItem(TRAVEL_BOOKINGS_KEY, JSON.stringify(bookings));
    try {
      transact(game, player.id, "bank", offer.price, `Voyages · ${offer.title}`, { action: "travel-booking", bookingId: booking.id });
    } catch (error) {
      bookings = previousBookings;
      localStorage.setItem(TRAVEL_BOOKINGS_KEY, JSON.stringify(bookings));
      throw error;
    }
    renderPlayers();
    renderBookings();
    showMessage(`Réservation fictive confirmée pour ${offer.title}. Aucun argent réel n'a été transféré.`, true);
  } catch (error) {
    showMessage(error.message);
  }
});
