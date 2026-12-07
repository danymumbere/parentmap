// Gestion du partage WhatsApp et du mode hors-ligne
import { whatsappData } from "./data.js";

export function initWhatsapp() {
  const select = document.getElementById("whatsapp-select");
  const preview = document.getElementById("whatsapp-preview");
  const btnCopy = document.getElementById("btn-copy-whatsapp");

  if (!select || !preview || !btnCopy) return;

  select.innerHTML = '<option value="">-- Sélectionnez une accroche --</option>';
  whatsappData.forEach(item => {
    const opt = document.createElement("option");
    opt.value = item.id;
    opt.textContent = item.title;
    select.appendChild(opt);
  });

  select.addEventListener("change", () => {
    const found = whatsappData.find(i => i.id === select.value);
    preview.value = found ? found.text : "";
  });

  btnCopy.addEventListener("click", () => {
    if (!preview.value) {
      alert("Veuillez sélectionner une accroche à copier.");
      return;
    }
    navigator.clipboard.writeText(preview.value).then(() => {
      alert("Accroche copiée pour WhatsApp ! Vous pouvez la coller dans votre groupe de mamans.");
    }).catch(() => {
      preview.select();
      document.execCommand("copy");
      alert("Accroche copiée !");
    });
  });
}

export function initOfflineIndicator() {
  const indicator = document.getElementById("offline-indicator");
  if (!indicator) return;

  function updateStatus() {
    if (navigator.onLine) {
      indicator.textContent = "Connecté • ParentMap Kinshasa";
      indicator.style.background = "#1b5e20";
    } else {
      indicator.textContent = "Mode hors-ligne actif • 100% Kinshasa";
      indicator.style.background = "#f57f17";
    }
  }

  window.addEventListener("online", updateStatus);
  window.addEventListener("offline", updateStatus);
  updateStatus();
}
