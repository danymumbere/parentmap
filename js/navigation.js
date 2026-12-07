// Gestion de la navigation par onglets et liaison explicite des boutons de navigation
export function initNavigation() {
  const navHome = document.getElementById("nav-home");
  const navScripts = document.getElementById("nav-scripts");
  const navSheets = document.getElementById("nav-sheets");
  const navWhatsapp = document.getElementById("nav-whatsapp");
  const navFaq = document.getElementById("nav-faq");

  const buttons = [navHome, navScripts, navSheets, navWhatsapp, navFaq].filter(Boolean);
  const sections = document.querySelectorAll(".app-section");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetFeature = btn.getAttribute("data-feature");

      buttons.forEach(b => b.classList.remove("active"));
      sections.forEach(s => s.classList.remove("active"));

      btn.classList.add("active");

      sections.forEach(sec => {
        if (sec.getAttribute("data-feature") === targetFeature) {
          sec.classList.add("active");
        }
      });
    });
  });
}
