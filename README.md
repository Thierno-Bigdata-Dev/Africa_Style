# Teranga Style — Boutique de Costumes Africains

Site vitrine e-commerce (statique) pour la vente de costumes africains : boubous brodés, bazin riche, wax, kente et bogolan pour homme, femme, enfant et cérémonies.

## Pages

| Page | Description |
|------|-------------|
| `index.html` | Accueil : héros, best-sellers, avantages, témoignages |
| `boutique.html` | Catalogue complet avec filtres par catégorie (Homme, Femme, Cérémonie, Enfant) |
| `produit.html?id=…` | Fiche produit : détails, quantité, ajout au panier, suggestions |
| `apropos.html` | Histoire de la marque et valeurs |
| `contact.html` | Formulaire de contact et informations pratiques |

## Fonctionnalités

- Catalogue de 12 produits défini dans `js/products.js` (nom, catégorie, prix en FCFA, promotion, détails)
- Filtres par catégorie avec support du paramètre d'URL `?cat=Homme`
- Panier persistant (localStorage) avec compteur flottant et total
- Commande WhatsApp : le panier génère un message pré-rempli (articles + total) envoyé au numéro de la boutique (`WHATSAPP_NUMERO` dans `js/products.js`), bouton WhatsApp flottant sur toutes les pages et commande directe depuis chaque fiche produit
- 100 % HTML/CSS/JS sans dépendance ni build, hébergeable partout (GitHub Pages, Netlify, nginx…)

## Structure

```
├── index.html
├── boutique.html
├── produit.html
├── apropos.html
├── contact.html
├── css/style.css
├── js/products.js    (données du catalogue)
├── js/panier.js      (logique du panier)
└── img/*.svg         (visuels produits)
```

## Lancer en local

```bash
python3 -m http.server 8080
```

Puis ouvrir http://localhost:8080
