const WHATSAPP_NUMERO = "221770000000";

const CATEGORIES = ["Homme", "Femme", "Cérémonie", "Enfant"];

const PRODUCTS = [
  {
    id: "boubou-roi",
    nom: "Boubou du Roi",
    categorie: "Homme",
    prix: 45000,
    ancienPrix: 55000,
    image: "img/boubou-roi.svg",
    description: "Boubou trois pièces en bazin riche brodé main, coupe ample et col majestueux. Idéal pour les grandes occasions religieuses et familiales.",
    details: ["Bazin riche Getzner", "Broderies main au col et poignets", "Tissé au Sénégal", "Tailles : S à XXL"],
    vedette: true
  },
  {
    id: "bazin-riche",
    nom: "Ensemble Bazin Riche",
    categorie: "Homme",
    prix: 38000,
    ancienPrix: null,
    image: "img/bazin-riche.svg",
    description: "Ensemble deux pièces en bazin riche teint à la main, motifs géométriques traditionnels et finitions cousues serré.",
    details: ["Bazin riche teint main", "Pantalon et tunique assortis", "Repassage facile", "Tailles : S à XL"],
    vedette: true
  },
  {
    id: "dashiki-wax",
    nom: "Dashiki Wax",
    categorie: "Homme",
    prix: 18000,
    ancienPrix: 22000,
    image: "img/dashiki-wax.svg",
    description: "Chemise dashiki en wax authentique, col rond brodé et poche poitrine. Confort et couleur au quotidien.",
    details: ["100% coton wax", "Broderie col traditionnelle", "Entretien machine 30°", "Tailles : S à XXL"],
    vedette: true
  },
  {
    id: "kaftan-bogolan",
    nom: "Kaftan Bogolan",
    categorie: "Homme",
    prix: 26000,
    ancienPrix: null,
    image: "img/kaftan-bogolan.svg",
    description: "Kaftan en bogolan malien, motifs symboliques peints à la main. Une pièce d'exception pour les soirées culturelles.",
    details: ["Bogolan authentique du Mali", "Motifs peints main", "Coupe droite", "Tailles : M à XXL"],
    vedette: false
  },
  {
    id: "chemise-kente",
    nom: "Chemise Kente",
    categorie: "Homme",
    prix: 22000,
    ancienPrix: null,
    image: "img/chemise-kente.svg",
    description: "Chemise moderne aux motifs kente ghanéens, coupe ajustée et boutons bois. Élégance africaine contemporaine.",
    details: ["Motifs kente imprimés", "Coupe ajustée", "Boutons en bois", "Tailles : S à XL"],
    vedette: false
  },
  {
    id: "robe-ankara",
    nom: "Robe Ankara Pagne",
    categorie: "Femme",
    prix: 30000,
    ancienPrix: 35000,
    image: "img/robe-ankara.svg",
    description: "Robe longue en tissu ankara, taille marquée et manches pagne évasées. Une silhouette qui fait tourner les têtes.",
    details: ["Tissu ankara premium", "Doublure coton", "Fermeture invisible dos", "Tailles : 36 à 48"],
    vedette: true
  },
  {
    id: "agbada-trois-pieces",
    nom: "Agbada Trois Pièces",
    categorie: "Cérémonie",
    prix: 75000,
    ancienPrix: null,
    image: "img/agbada-trois-pieces.svg",
    description: "Agbada de cérémonie complet : chemise intérieure, tunique brodée et grande cape brodée main. L'élégance absolue.",
    details: ["Bazin riche brodé main", "Cape, tunique et pantalon", "Broderie fil or", "Sur mesure disponible"],
    vedette: true
  },
  {
    id: "ensemble-pagne",
    nom: "Ensemble Pagne Tissé",
    categorie: "Femme",
    prix: 34000,
    ancienPrix: null,
    image: "img/ensemble-pagne.svg",
    description: "Ensemble haut et jupe en pagne tissé, tissage traditionnel ivoirien et couleurs éclatantes.",
    details: ["Pagne tissé artisanalement", "Haut col V et jupe portefeuille", "Pièces vendues ensemble", "Tailles : 36 à 46"],
    vedette: false
  },
  {
    id: "boubou-femme",
    nom: "Boubou Femme Brodé",
    categorie: "Femme",
    prix: 42000,
    ancienPrix: 48000,
    image: "img/boubou-femme.svg",
    description: "Grand boubou féminin en bazin brodé, volants et broderies dorées. Confort majestueux pour vos cérémonies.",
    details: ["Bazin riche brodé", "Volants cousus main", "Foulard assorti offert", "Taille unique ajustable"],
    vedette: true
  },
  {
    id: "costume-tisse",
    nom: "Costume Pagne Tissé",
    categorie: "Cérémonie",
    prix: 68000,
    ancienPrix: null,
    image: "img/costume-tisse.svg",
    description: "Costume deux pièces en pagne tissé kente, veste structurée et pantalon droit. Pour les mariages d'exception.",
    details: ["Pagne kente tissé main", "Veste doublée satin", "Pantalon coupe droite", "Sur mesure disponible"],
    vedette: false
  },
  {
    id: "ensemble-bazin-femme",
    nom: "Ensemble Bazin Femme",
    categorie: "Femme",
    prix: 36000,
    ancienPrix: null,
    image: "img/ensemble-bazin-femme.svg",
    description: "Ensemble tunique et pantalon en bazin teinté, broderies ton sur ton et coupe fluide.",
    details: ["Bazin teinté main", "Broderie ton sur ton", "Coupe fluide", "Tailles : 36 à 48"],
    vedette: false
  },
  {
    id: "tenue-ceremonie",
    nom: "Tenue de Cérémonie Enfant",
    categorie: "Enfant",
    prix: 15000,
    ancienPrix: 19000,
    image: "img/tenue-ceremonie.svg",
    description: "Tenue traditionnelle pour enfant de 3 à 12 ans, boubou miniature brodé assorti au choix des parents.",
    details: ["Bazin doux et léger", "Broderies enfantines", "3 à 12 ans", "Couleurs au choix"],
    vedette: false
  }
];
