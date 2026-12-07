// Gestion sécurisée du stockage local
export function getFavorites() {
  try {
    const data = localStorage.getItem("parentmap_favorites");
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Erreur de lecture localStorage", e);
    return [];
  }
}

export function saveFavorite(sheetId) {
  try {
    const favs = getFavorites();
    if (!favs.includes(sheetId)) {
      favs.push(sheetId);
      localStorage.setItem("parentmap_favorites", JSON.stringify(favs));
    }
  } catch (e) {
    console.error("Erreur d'écriture localStorage", e);
  }
}

export function removeFavorite(sheetId) {
  try {
    let favs = getFavorites();
    favs = favs.filter(id => id !== sheetId);
    localStorage.setItem("parentmap_favorites", JSON.stringify(favs));
  } catch (e) {
    console.error("Erreur de suppression localStorage", e);
  }
}
