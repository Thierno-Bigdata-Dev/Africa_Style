const fs = require("fs");

const PAGES = ["index.html", "boutique.html", "produit.html", "apropos.html", "contact.html"];
const FICHE_CHAMPS = ["nom", "categorie", "prix", "image", "description", "details"];
let erreurs = 0;

const echec = (msg) => { console.error("ERREUR:", msg); erreurs++; };
const ok = (msg) => console.log("OK:", msg);

for (const fichier of ["js/products.js", "js/panier.js"]) {
  try {
    new Function(fs.readFileSync(fichier, "utf8"));
  } catch (e) {
    echec(`${fichier}: ${e.message}`);
  }
}
if (erreurs === 0) ok("syntaxe des scripts JS");

const { PRODUCTS, CATEGORIES, WHATSAPP_NUMERO } = new Function(
  fs.readFileSync("js/products.js", "utf8") + "; return { PRODUCTS, CATEGORIES, WHATSAPP_NUMERO };"
)();

if (!/^\d{8,15}$/.test(WHATSAPP_NUMERO)) echec(`WHATSAPP_NUMERO invalide: ${WHATSAPP_NUMERO}`);
else ok(`numéro WhatsApp configuré (+${WHATSAPP_NUMERO})`);

const ids = new Set(PRODUCTS.map((p) => p.id));
if (ids.size !== PRODUCTS.length) echec("identifiants de produits dupliqués");
else ok(`catalogue: ${PRODUCTS.length} produits, ids uniques`);

for (const p of PRODUCTS) {
  for (const champ of FICHE_CHAMPS) {
    if (!(champ in p) || p[champ] === "" || p[champ] === null) echec(`${p.id}: champ manquant ou vide "${champ}"`);
  }
  if (!CATEGORIES.includes(p.categorie)) echec(`${p.id}: catégorie inconnue "${p.categorie}"`);
  if (typeof p.prix !== "number" || p.prix <= 0) echec(`${p.id}: prix invalide`);
  if (p.ancienPrix !== null && p.ancienPrix <= p.prix) echec(`${p.id}: ancienPrix doit être supérieur au prix`);
  if (!fs.existsSync(p.image)) echec(`${p.id}: image introuvable ${p.image}`);
}
if (erreurs === 0) ok("intégrité des produits et des images");

for (const page of PAGES) {
  if (!fs.existsSync(page)) { echec(`page manquante: ${page}`); continue; }
  let html = fs.readFileSync(page, "utf8");
  let scripts = [];
  html = html.replace(/<script[\s\S]*?<\/script>/g, (m) => { scripts.push(m); return "<script></script>"; });
  if (!html.trim().endsWith("</html>")) echec(`${page}: document incomplet`);
  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const ref = m[1];
    if (/^(https?:|#|mailto:|tel:)/.test(ref)) continue;
    const local = ref.split("?")[0].split("#")[0];
    if (local && !fs.existsSync(local)) echec(`${page}: lien rompu ${ref}`);
  }
  for (const s of scripts) {
    const code = s.replace(/<\/?script[^>]*>/g, "");
    try {
      new Function("PRODUCTS", "CATEGORIES", "WHATSAPP_NUMERO", "fmtPrix", "ajouterAuPanier", "commanderProduitWhatsApp", "initPanierFlottant", "document", "window", "localStorage", code);
    } catch (e) {
      echec(`${page}: script inline invalide (${e.message})`);
    }
  }
}
if (erreurs === 0) ok("pages HTML, liens internes et scripts inline");

if (erreurs > 0) {
  console.error(`\n${erreurs} erreur(s) — déploiement bloqué.`);
  process.exit(1);
}
console.log("\nToutes les vérifications sont passées.");
