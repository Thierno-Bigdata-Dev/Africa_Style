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

## Déploiement (DevOps)

- **Hébergement** : GitHub Pages, source `main / (root)`, HTTPS automatique, CDN mondial intégré.
- **Site en ligne** : https://thierno-bigdata-dev.github.io/Africa_Style/
- **CI** : `.github/workflows/ci.yml` exécute `node scripts/verify.js` à chaque push et pull request (syntaxe JS, intégrité du catalogue, images, liens internes, scripts inline). Un push défectueux est bloqué avant d'atteindre la production.
- **Vérification locale avant push** : `node scripts/verify.js`
- **Déploiement** : automatique dès qu'un commit arrive sur `main` et que la CI est verte ; un rollback revient à `git revert` puis pousser.

### Ajouter un produit

1. Créer le visuel dans `img/`
2. Ajouter une entrée dans `PRODUCTS` (`js/products.js`) — `scripts/verify.js` contrôle la complétude
3. Régénérer l'entrée du produit dans `sitemap.xml` si nécessaire, pousser sur `main`

### Scalabilité

Le site est 100 % statique et autonome (aucune ressource externe) : il tient la charge d'un CDN sans base de données ni serveur à dimensionner. Limites GitHub Pages à connaître : dépôt ≤ 1 Go, bande passante douce ≤ 100 Go/mois, builds ≤ 10/min. En cas de trafic important : ajouter un domaine personnalisé (cache CDN conservé), puis si besoin migrer vers Cloudflare Pages ou Netlify — le site étant statique, la migration est un simple changement de source.

### Bonnes pratiques en vigueur

- `.editorconfig` pour un format homogène
- `404.html` sur mesure servie par Pages
- `sitemap.xml` + `robots.txt` pour l'indexation
- Secrets : aucun — le site n'a pas de clé API ; le numéro WhatsApp est public par nature
