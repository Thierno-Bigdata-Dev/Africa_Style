const fmtPrix = (n) => n.toLocaleString("fr-FR") + " FCFA";

let panier = [];
try {
  panier = JSON.parse(localStorage.getItem("panier-teranga") || "[]");
} catch (e) {
  panier = [];
}

function sauverPanier() {
  localStorage.setItem("panier-teranga", JSON.stringify(panier));
  majPanierUI();
}

function ajouterAuPanier(id, quantite = 1) {
  const existant = panier.find((l) => l.id === id);
  if (existant) {
    existant.qte += quantite;
  } else {
    panier.push({ id, qte: quantite });
  }
  sauverPanier();
}

function retirerDuPanier(id) {
  panier = panier.filter((l) => l.id !== id);
  sauverPanier();
}

function majPanierUI() {
  const compteur = document.getElementById("panier-compteur");
  if (compteur) {
    const total = panier.reduce((s, l) => s + l.qte, 0);
    compteur.textContent = total;
  }
  const liste = document.getElementById("panier-liste-items");
  const totalEl = document.getElementById("panier-total");
  if (!liste) return;

  if (panier.length === 0) {
    liste.innerHTML = '<li class="panier-vide">Votre panier est vide.</li>';
    totalEl.textContent = "0 FCFA";
    return;
  }

  let total = 0;
  liste.innerHTML = "";
  panier.forEach((l) => {
    const p = PRODUCTS.find((x) => x.id === l.id);
    if (!p) return;
    total += p.prix * l.qte;
    const li = document.createElement("li");
    li.innerHTML = `<span>${p.nom} × ${l.qte}</span><span>${fmtPrix(p.prix * l.qte)}</span>`;
    const btn = document.createElement("button");
    btn.className = "retirer";
    btn.textContent = "×";
    btn.setAttribute("aria-label", "Retirer " + p.nom);
    btn.addEventListener("click", () => retirerDuPanier(p.id));
    li.appendChild(btn);
    liste.appendChild(li);
  });
  totalEl.textContent = fmtPrix(total);
}

function commanderWhatsApp() {
  if (panier.length === 0) return;
  let total = 0;
  const lignes = panier.map((l) => {
    const p = PRODUCTS.find((x) => x.id === l.id);
    if (!p) return null;
    total += p.prix * l.qte;
    return `• ${p.nom} × ${l.qte} — ${fmtPrix(p.prix * l.qte)}`;
  }).filter(Boolean);
  const message = `Bonjour Teranga Style ! Je souhaite commander :\n${lignes.join("\n")}\n\nTotal : ${fmtPrix(total)}\n\nMerci de me confirmer la disponibilité et la livraison.`;
  window.open("https://wa.me/" + WHATSAPP_NUMERO + "?text=" + encodeURIComponent(message), "_blank");
}

function commanderProduitWhatsApp(produit, quantite) {
  const message = `Bonjour Teranga Style ! Je souhaite commander :\n• ${produit.nom} × ${quantite} — ${fmtPrix(produit.prix * quantite)}\n\nMerci de me confirmer la disponibilité et la livraison.`;
  window.open("https://wa.me/" + WHATSAPP_NUMERO + "?text=" + encodeURIComponent(message), "_blank");
}

function initWhatsApp() {
  document.querySelectorAll(".whatsapp-flottant").forEach((a) => {
    a.href = "https://wa.me/" + WHATSAPP_NUMERO;
  });
  const btnPanier = document.getElementById("btn-commander-whatsapp");
  if (btnPanier) btnPanier.addEventListener("click", commanderWhatsApp);
}

function initPanierFlottant() {
  const btn = document.getElementById("panier-flottant");
  const liste = document.getElementById("panier-liste");
  if (!btn || !liste) return;
  btn.addEventListener("click", () => liste.classList.toggle("ouvert"));
  majPanierUI();
  initWhatsApp();
}
