// Gestion du simulateur de conversation kinois
import { topicsData } from "./data.js";

export function initConversations() {
  const select = document.getElementById("topic-select");
  const btn = document.getElementById("btn-generate-script");
  const output = document.getElementById("script-output");

  if (!select || !btn || !output) return;

  // Remplir le select
  select.innerHTML = '<option value="">-- Sélectionnez un sujet --</option>';
  topicsData.forEach(topic => {
    const opt = document.createElement("option");
    opt.value = topic.id;
    opt.textContent = topic.title;
    select.appendChild(opt);
  });

  btn.addEventListener("click", () => {
    const val = select.value;
    if (!val) {
      output.textContent = "Veuillez sélectionner un sujet sensible pour obtenir les mots justes.";
      return;
    }
    const found = topicsData.find(t => t.id === val);
    if (found) {
      output.textContent = found.script;
    }
  });
}
