// Point d'entrée principal de l'application ParentMap
import { initNavigation } from "./navigation.js";
import { initConversations } from "./conversations.js";
import { initWhatsapp, initOfflineIndicator } from "./whatsapp.js";
import { sheetsData, faqData } from "./data.js";
import { getFavorites, saveFavorite, removeFavorite } from "./storage.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initConversations();
  initWhatsapp();
  initOfflineIndicator();
  renderSheets();
  renderFaq();
});

function renderSheets() {
  const container = document.getElementById("sheets-container");
  const favContainer = document.getElementById("favorites-container");
  if (!container || !favContainer) return;

  const favorites = getFavorites();

  container.innerHTML = "";
  sheetsData.forEach(sheet => {
    const isFav = favorites.includes(sheet.id);
    const card = document.createElement("div");
    card.className = "sheet-card card";
    card.innerHTML = `
      <span class="badge" style="background:#e8f5e9; color:#1b5e20; padding:2px 8px; border-radius:4px; font-size:0.8rem; font-weight:bold;">${sheet.category}</span>
      <h3 style="margin-top:8px;">${sheet.title}</h3>
      <p>${sheet.content}</p>
      <button data-id="${sheet.id}">${isFav ? "Retirer des favoris" : "Ajouter aux favoris"}</button>
    `;
    const btn = card.querySelector("button");
    btn.addEventListener("click", () => {
      if (isFav) {
        removeFavorite(sheet.id);
      } else {
        saveFavorite(sheet.id);
      }
      renderSheets();
    });
    container.appendChild(card);
  });

  // Favoris
  favContainer.innerHTML = "";
  const favSheets = sheetsData.filter(s => favorites.includes(s.id));
  if (favSheets.length === 0) {
    favContainer.innerHTML = '<p style="color:#757575; font-size:0.9rem;">Aucune fiche en favoris pour le moment.</p>';
  } else {
    favSheets.forEach(sheet => {
      const card = document.createElement("div");
      card.className = "sheet-card card";
      card.innerHTML = `
        <span class="badge" style="background:#fff3e0; color:#e65100; padding:2px 8px; border-radius:4px; font-size:0.8rem; font-weight:bold;">${sheet.category}</span>
        <h3 style="margin-top:8px;">${sheet.title}</h3>
        <p>${sheet.content}</p>
      `;
      favContainer.appendChild(card);
    });
  }
}

function renderFaq() {
  const container = document.getElementById("faq-container");
  if (!container) return;

  container.innerHTML = "";
  faqData.forEach(item => {
    const card = document.createElement("div");
    card.className = "faq-card card";
    card.innerHTML = `
      <h3 style="color:#1b5e20; margin-bottom:6px;">${item.question}</h3>
      <p>${item.answer}</p>
    `;
    container.appendChild(card);
  });
}
