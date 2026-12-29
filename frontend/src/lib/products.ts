import { catalogBySlug, catalogProducts, productImage, productPlaceholderLabel } from "@/data/products";

export type Review = {
  name: string;
  city: string;
  stars: number;
  text: string;
  verified: boolean;
};

export type Benefit = {
  title: string;
  body: string;
  imageLabel: string;
  image?: string;
  imageAspect?: "square" | "wide" | "portrait" | "hero";
  imageFit?: "cover" | "contain";
};

export type ScienceBlock = { title: string; body: string; stat?: string };
export type Stat = { value: string; label: string };
export type ResultStep = { when: string; text: string };
export type Expert = { name: string; title: string; quote: string };
export type HowToStep = { title: string; body: string };
export type HowTo = {
  title: string;
  subtitle: string;
  frequency: string;
  timeNeeded: string;
  steps: HowToStep[];
  tip: string;
  ritualLine: string;
};

export type Product = {
  slug: string;
  sku: string;
  name: string;
  nameEn: string;
  heading: string;
  sub: string;
  need: string;
  forWhom: string;
  destined: string;
  ingredientsNote: string;
  format: string;
  emoji: string;
  image: string;
  placeholderLabel: string;
  price: number;
  rating: number;
  reviewsCount: number;
  scarcity: string;
  gallery: string[];
  galleryShots?: { src: string; label: string }[];
  howtoImage?: string;
  bullets: string[];
  valueProps: string[];
  problem: string;
  pains: string[];
  stats: Stat[];
  benefits: Benefit[];
  science: ScienceBlock[];
  results: ResultStep[];
  howto: HowTo;
  expert: Expert;
  materials: { label: string; value: string }[];
  certificates: string[];
  specs: { label: string; value: string }[];
  faq: { q: string; a: string }[];
  reviews: Review[];
  crossSell: string[];
  metaTitle: string;
  metaDescription: string;
  legalNotice?: string;
};

const copy: Record<
  string,
  Omit<Product, "slug" | "sku" | "name" | "image" | "placeholderLabel" | "price" | "format">
> = {
  "masque-cheveux": {
    nameEn: "Hydrating Hair Mask",
    heading: "Les longueurs retrouvent leur souplesse dans un geste que l'on tient chez soi.",
    sub: "Un masque en pot, à poser puis à rincer. Il soigne l'apparence du cheveu, facilite le démêlage, et s'inscrit dans une routine calme.",
    need: "Longueurs sèches, toucher rêche, coiffage difficile",
    forWhom:
      "Pour vous, si le peigne accroche, si les longueurs paraissent ternes après la chaleur ou le quotidien, et si vous préférez un geste clair à une promesse de salon.",
    destined:
      "Destiné aux longueurs et aux pointes. Un soin cosmétique d'apparence : souplesse, confort, discipline du cheveu. Ce n'est pas un traitement contre la chute.",
    ingredientsNote:
      "La composition complète figure sur l'emballage. Un actif n'est nommé que lorsqu'il peut être garanti. Ici, le format, le geste et l'usage sont clairs : un masque à rincer.",
    emoji: "",
    rating: 0,
    reviewsCount: 0,
    scarcity: "",
    gallery: ["Pot", "Texture", "Application", "Après le soin"],
    galleryShots: [
      { src: "/images/products/masque-cheveux.jpg", label: "Pot" },
      { src: "/images/products/masque-cheveux-texture.jpg", label: "Texture" },
      { src: "/images/products/masque-cheveux-application.jpg", label: "Application" },
      { src: "/images/products/masque-cheveux-apres.jpg", label: "Après le soin" },
    ],
    howtoImage: "/images/products/masque-cheveux-application.jpg",
    bullets: [
      "Nourrit l'apparence des longueurs et facilite le démêlage",
      "Pose d'environ 10 minutes, puis rinçage",
      "Format pot, pour une routine que vous répétez chez vous",
      "249 DH · livraison offerte · paiement à la livraison",
    ],
    valueProps: ["Souplesse", "Geste simple", "Routine maison", "Paiement à la livraison"],
    problem:
      "Quand les longueurs manquent de souplesse, le coiffage tire et le toucher reste rêche. Le soin juste n'est pas le plus bruyant. C'est un masque dont le geste, le temps de pose et le prix se comprennent.",
    pains: [
      "Mes longueurs manquent de souplesse",
      "Je veux un soin que je peux faire seule, chez moi",
      "Je veux comprendre le geste avant de commander",
    ],
    stats: [
      { value: "Pot", label: "format soin" },
      { value: "10 min", label: "temps de pose" },
      { value: "2–3×", label: "par semaine" },
      { value: "249 DH", label: "livraison offerte" },
    ],
    results: [
      {
        when: "Après la première pose",
        text: "Le toucher peut paraître plus souple, et le peigne passe plus facilement. Les résultats varient.",
      },
      {
        when: "Quand le geste devient une habitude",
        text: "Les longueurs paraissent plus disciplinées. La régularité compte plus que la quantité.",
      },
    ],
    howto: {
      title: "Mode d'emploi",
      subtitle: "Quatre gestes, pour que le soin soit juste dès la première fois.",
      frequency: "2 à 3 fois par semaine",
      timeNeeded: "10 minutes",
      steps: [
        { title: "Lavez les cheveux", body: "Shampooing doux, puis essorez l'excès d'eau. Les cheveux restent humides." },
        { title: "Répartissez le masque", body: "Des longueurs aux pointes. Évitez le cuir chevelu s'il est gras." },
        { title: "Laissez poser", body: "Environ 10 minutes. Ce temps de pose fait partie du soin." },
        { title: "Rincez", body: "À l'eau tiède, puis démêlez en douceur." },
      ],
      tip: "Un masque utile se juge à la régularité. Ceci est un soin cosmétique, pas un traitement médical.",
      ritualLine: "Si vous voulez une routine plus complète, le masque s'associe au sérum niacinamide ou au collagène marin.",
    },
    expert: {
      name: "Lamsa Glow",
      title: "Maison de soin",
      quote: "Un masque juste n'a pas besoin d'élever la voix. Il a besoin d'un geste clair, d'une texture que l'on comprend, et d'un prix visible avant la commande.",
    },
    benefits: [
      {
        title: "Un toucher plus souple",
        body: "Le masque se pose sur les longueurs pour soigner leur apparence. Après le rinçage, le cheveu se démêle plus volontiers, et le coiffage devient plus simple.",
        imageLabel: "Masque Capillaire Hydratant",
        image: "/images/products/masque-cheveux-apres.jpg",
        imageAspect: "portrait",
      },
      {
        title: "Un choix que l'on peut tenir",
        body: "Un pot, dix minutes, un rinçage. Dès la réception, le geste est connu. Cette clarté rassure davantage qu'une promesse trop grande.",
        imageLabel: "Masque Capillaire Hydratant",
        image: "/images/products/masque-cheveux-rituel.jpg",
        imageAspect: "portrait",
      },
    ],
    science: [
      {
        title: "Pourquoi un masque",
        body: "Un shampooing nettoie. Un masque laisse au cheveu un temps de soin, puis se rince. C'est ce temps qui sert les longueurs sèches.",
        stat: "Soin à rincer",
      },
      {
        title: "Ce qu'il vise",
        body: "L'apparence du cheveu : souplesse, confort, discipline. Pas une transformation médicale.",
        stat: "Cosmétique",
      },
      {
        title: "Ce qui rend le choix juste",
        body: "Un format pot, un usage 2 à 3 fois par semaine, un prix unitaire visible.",
        stat: "Routine claire",
      },
    ],
    materials: [
      { label: "Format", value: "Pot" },
      { label: "Usage", value: "Longueurs et pointes, après le lavage" },
      { label: "Composition", value: "Indiquée sur l'emballage" },
      { label: "Catégorie", value: "Soin capillaire cosmétique" },
    ],
    certificates: [],
    specs: [
      { label: "Format", value: "Pot" },
      { label: "Prix", value: "249 DH · livraison offerte" },
      { label: "Paiement", value: "À la livraison" },
    ],
    faq: [
      {
        q: "Est-ce le bon soin si mes cheveux sont secs ?",
        a: "Oui, s'il s'agit d'un manque de souplesse et de confort sur les longueurs. Le masque se pose, puis se rince. Les résultats varient.",
      },
      { q: "Comment l'utiliser ?", a: "Sur cheveux humides, des longueurs aux pointes, environ 10 minutes, puis rincer." },
      { q: "Est-ce un traitement contre la chute ?", a: "Non. C'est un soin cosmétique d'apparence. Ce n'est pas un traitement médical." },
      { q: "Comment payer ?", a: "Paiement à la livraison. La livraison est offerte. Une conseillère confirme la commande avant l'envoi." },
    ],
    reviews: [],
    crossSell: ["niacinamide", "collagen-marin"],
    metaTitle: "Masque Capillaire Hydratant | Lamsa Glow",
    metaDescription:
      "Masque capillaire pour des longueurs plus souples. 249 DH, livraison offerte, paiement à la livraison.",
  },
  niacinamide: {
    nameEn: "Niacinamide Radiance Serum",
    heading: "Un teint plus uni commence par un actif nommé, dans un flacon qui dure.",
    sub: "Sérum à la niacinamide, en flacon de 50 ml. Un geste quotidien pour l'apparence du teint : plus confortable, plus lumineux, sans alourdir la routine.",
    need: "Teint irrégulier, peau qui manque d'éclat",
    forWhom:
      "Pour vous, si la peau paraît fatiguée ou irrégulière, et si vous voulez un soin visage simple, avec un actif nommé et un format qui dure.",
    destined:
      "Destiné au visage, matin ou soir, avant la crème. Soin cosmétique pour l'apparence du teint. Ce n'est pas un traitement dermatologique.",
    ingredientsNote:
      "L'actif nommé est la niacinamide, aussi appelée vitamine B3. Actif cosmétique utilisé pour l'apparence d'un teint plus uniforme et d'une peau plus confortable. La composition complète figure sur l'emballage.",
    emoji: "",
    rating: 0,
    reviewsCount: 0,
    scarcity: "",
    gallery: ["Flacon 50 ml", "Texture", "Application", "Routine"],
    galleryShots: [
      { src: "/images/products/niacinamide.jpg", label: "Flacon 50 ml" },
      { src: "/images/products/niacinamide-texture.jpg", label: "Texture" },
      { src: "/images/products/niacinamide-application.jpg", label: "Application" },
      { src: "/images/products/niacinamide-routine.jpg", label: "Routine" },
    ],
    howtoImage: "/images/products/niacinamide-application.jpg",
    bullets: [
      "Niacinamide, actif cosmétique pour l'apparence du teint",
      "Flacon généreux de 50 ml, pensé pour durer",
      "Texture légère, matin ou soir, avant la crème",
      "239 DH · livraison offerte · paiement à la livraison",
    ],
    valueProps: ["Niacinamide", "50 ml", "Geste quotidien", "Paiement à la livraison"],
    problem:
      "Un teint irrégulier se voit dans la lumière du matin. Faut-il multiplier les soins, ou choisir un sérum que l'on comprend ? La niacinamide est un actif connu. Le flacon de 50 ml permet de tenir le geste assez longtemps pour le juger avec calme.",
    pains: [
      "Mon teint paraît irrégulier ou fatigué",
      "Je veux un actif nommé, pas un slogan",
      "Je veux un format qui accompagne vraiment la routine",
    ],
    stats: [
      { value: "50 ml", label: "format généreux" },
      { value: "Niacinamide", label: "actif nommé" },
      { value: "Quotidien", label: "matin ou soir" },
      { value: "239 DH", label: "livraison offerte" },
    ],
    results: [
      {
        when: "Dès les premières applications",
        text: "La peau peut paraître plus confortable. La texture légère se pose sans alourdir. Les résultats varient.",
      },
      {
        when: "Avec un geste quotidien",
        text: "Le teint peut paraître plus uni lorsque le sérum devient une habitude, avec la crème et la protection solaire le matin.",
      },
    ],
    howto: {
      title: "Mode d'emploi",
      subtitle: "Un geste court, pour que le sérum trouve sa place dans la journée.",
      frequency: "Chaque jour",
      timeNeeded: "1 minute",
      steps: [
        { title: "Nettoyez le visage", body: "Peau propre et sèche." },
        { title: "Déposez quelques gouttes", body: "Sur le visage, en évitant le contour immédiat des yeux." },
        { title: "Faites pénétrer", body: "Par de légers mouvements, sans frotter." },
        { title: "Poursuivez la routine", body: "Crème ensuite, et protection solaire le matin." },
      ],
      tip: "En cas de sensibilité, espacez les applications. Ceci est un cosmétique, pas un médicament.",
      ritualLine: "Le sérum se combine avec la crème zones délicates, ou avec le collagène marin si vous voulez une routine intérieur et extérieur.",
    },
    expert: {
      name: "Lamsa Glow",
      title: "Maison de soin",
      quote: "Un sérum juste se reconnaît à trois choses : l'actif est nommé, le format est généreux, et la promesse reste à la mesure d'un soin cosmétique.",
    },
    benefits: [
      {
        title: "La niacinamide, dite clairement",
        body: "La niacinamide est un actif cosmétique utilisé pour l'apparence du teint. Elle est nommée, son rôle est expliqué, et le résultat est laissé à la régularité.",
        imageLabel: "Sérum Éclat Niacinamide",
        image: "/images/products/niacinamide-application.jpg",
        imageAspect: "portrait",
      },
      {
        title: "Le format 50 ml porte la routine",
        body: "Un flacon généreux évite d'interrompre le geste trop tôt. L'habitude peut s'installer, matin ou soir, et le soin se juge dans la durée.",
        imageLabel: "Sérum Éclat Niacinamide",
        image: "/images/products/niacinamide-format.jpg",
        imageAspect: "portrait",
      },
    ],
    science: [
      {
        title: "Niacinamide",
        body: "Actif cosmétique associé à l'apparence d'un teint plus uni et d'une peau plus confortable.",
        stat: "Vitamine B3",
      },
      {
        title: "Format 50 ml",
        body: "Un volume pensé pour un usage quotidien, sans que le flacon s'épuise trop vite.",
        stat: "50 ml",
      },
      {
        title: "Place dans la routine",
        body: "Après le nettoyage, avant la crème. Le matin, la protection solaire suit.",
        stat: "Geste court",
      },
    ],
    materials: [
      { label: "Actif nommé", value: "Niacinamide" },
      { label: "Format", value: "Flacon 50 ml" },
      { label: "Composition", value: "Indiquée sur l'emballage" },
      { label: "Catégorie", value: "Soin visage cosmétique" },
    ],
    certificates: [],
    specs: [
      { label: "Contenance", value: "50 ml" },
      { label: "Actif", value: "Niacinamide" },
      { label: "Prix", value: "239 DH · livraison offerte" },
      { label: "Paiement", value: "À la livraison" },
    ],
    faq: [
      {
        q: "À quoi sert la niacinamide ?",
        a: "C'est un actif cosmétique utilisé pour l'apparence du teint et le confort de la peau. Ce n'est pas un traitement médical. Les résultats varient.",
      },
      { q: "Pourquoi 50 ml ?", a: "Pour que le geste quotidien puisse durer. Le format généreux fait partie du soin." },
      { q: "Quand l'appliquer ?", a: "Matin ou soir, sur peau propre, avant la crème. Le matin, ajoutez une protection solaire." },
      { q: "Comment payer ?", a: "Paiement à la livraison. La livraison est offerte." },
    ],
    reviews: [],
    crossSell: ["eclat-zone-intime", "collagen-marin"],
    metaTitle: "Sérum Éclat Niacinamide 50 ml | Lamsa Glow",
    metaDescription:
      "Sérum niacinamide 50 ml pour l'apparence du teint. 239 DH, livraison offerte, paiement à la livraison au Maroc.",
  },
  "eclat-zone-intime": {
    nameEn: "Intimate Cream",
    heading: "Les zones de frottement méritent un soin nommé avec précision, et posé avec discrétion.",
    sub: "Soin unifiant et apaisant pour zones sensibles et de frottement : aisselles, coudes, genoux, maillot.",
    need: "Aisselles, coudes, genoux, maillot",
    forWhom:
      "Pour vous, si ces zones demandent un soin régulier et discret, et si vous voulez savoir exactement où l'appliquer avant de commander.",
    destined:
      "Destiné aux zones sensibles et de frottement : aisselles, coudes, genoux, maillot. Soin cosmétique unifiant et apaisant, usage externe. Aucune promesse médicale.",
    ingredientsNote:
      "La composition complète figure sur l'emballage. Ce soin est décrit par son usage et par les zones concernées, sans rôle médical.",
    emoji: "",
    rating: 0,
    reviewsCount: 0,
    scarcity: "",
    gallery: ["Pot", "Texture", "Application", "Routine"],
    galleryShots: [
      { src: "/images/products/creme-intime.jpg", label: "Pot" },
      { src: "/images/products/creme-intime-texture.jpg", label: "Texture" },
      { src: "/images/products/creme-intime-application.jpg", label: "Application" },
      { src: "/images/products/creme-intime-routine.jpg", label: "Routine" },
    ],
    howtoImage: "/images/products/creme-intime-zones.jpg",
    bullets: [
      "Soin unifiant et apaisant pour zones sensibles et de frottement",
      "Aisselles, coudes, genoux, maillot",
      "Une petite quantité, un geste localisé, à la maison",
      "239 DH · livraison offerte · paiement à la livraison",
    ],
    valueProps: ["Zones nommées", "Geste discret", "Texture crème", "Paiement à la livraison"],
    problem:
      "Certaines zones sont sollicitées chaque jour par le frottement, et l'on hésite à en parler, donc à choisir. Le soin juste nomme les zones, dit comment l'appliquer, et reste à sa place : un cosmétique unifiant et apaisant.",
    pains: [
      "Je cherche un soin pour les zones de frottement",
      "Je veux un geste discret, chez moi",
      "Je veux un texte clair, sans promesse médicale",
    ],
    stats: [
      { value: "Pot 50g", label: "format crème" },
      { value: "4 zones", label: "aisselles, coudes, genoux, maillot" },
      { value: "Local", label: "application ciblée" },
      { value: "239 DH", label: "livraison offerte" },
    ],
    results: [
      {
        when: "Avec un usage régulier",
        text: "La peau de ces zones peut paraître plus confortable. Les résultats varient d'une personne à l'autre.",
      },
      {
        when: "Dans la routine",
        text: "Le geste reste court, localisé, et facile à tenir. C'est ce qui permet de juger le soin avec calme.",
      },
    ],
    howto: {
      title: "Mode d'emploi",
      subtitle: "Une noisette, sur peau propre et sèche.",
      frequency: "Chaque jour, ou selon le besoin",
      timeNeeded: "1 minute",
      steps: [
        { title: "Nettoyez la zone", body: "Peau propre et parfaitement sèche." },
        { title: "Déposez une petite quantité", body: "Sur aisselles, coudes, genoux ou maillot." },
        { title: "Faites pénétrer", body: "Par de légers mouvements, sans frotter." },
        { title: "Laissez absorber", body: "Avant de vous habiller." },
      ],
      tip: "Usage externe uniquement. En cas d'irritation, arrêtez l'application. Ceci n'est pas un médicament.",
      ritualLine: "Cette crème s'associe au sérum niacinamide si vous voulez aussi un geste pour le visage.",
    },
    expert: {
      name: "Lamsa Glow",
      title: "Maison de soin",
      quote: "Un soin pour les zones délicates inspire confiance lorsqu'il dit où se poser, comment faire, et ce qu'il ne promet pas.",
    },
    benefits: [
      {
        title: "Des zones nommées, sans détour",
        body: "Aisselles, coudes, genoux, maillot. Un soin unifiant et apaisant pour zones sensibles et de frottement. Sa destination est connue avant d'ouvrir le pot.",
        imageLabel: "Crème Intime",
        image: "/images/products/creme-intime-zones.jpg",
        imageAspect: "portrait",
      },
      {
        title: "Un geste que l'on peut garder pour soi",
        body: "Une petite quantité, une application locale, une minute. La discrétion fait partie du confort.",
        imageLabel: "Crème Intime",
        image: "/images/products/creme-intime-routine.jpg",
        imageAspect: "portrait",
      },
    ],
    science: [
      {
        title: "Pourquoi un soin local",
        body: "Ces zones ne demandent pas la même routine que le visage. La crème se pose uniquement là où le frottement se fait sentir.",
        stat: "Geste ciblé",
      },
      {
        title: "Zones concernées",
        body: "Aisselles, coudes, genoux, maillot.",
        stat: "Zones nommées",
      },
      {
        title: "Cadre du soin",
        body: "Cosmétique unifiant et apaisant. Aucune promesse médicale. Les résultats varient.",
        stat: "Sobre",
      },
    ],
    materials: [
      { label: "Format", value: "Pot 50g" },
      { label: "Zones", value: "Aisselles, coudes, genoux, maillot" },
      { label: "Composition", value: "Indiquée sur l'emballage" },
      { label: "Catégorie", value: "Soin cosmétique externe" },
    ],
    certificates: [],
    specs: [
      { label: "Format", value: "Pot 50g" },
      { label: "Prix", value: "239 DH · livraison offerte" },
      { label: "Paiement", value: "À la livraison" },
    ],
    faq: [
      {
        q: "Où l'appliquer ?",
        a: "Sur les zones sensibles et de frottement : aisselles, coudes, genoux, maillot. Peau propre et sèche.",
      },
      {
        q: "Est-ce un traitement médical ?",
        a: "Non. C'est un soin cosmétique unifiant et apaisant. Les résultats varient.",
      },
      { q: "Comment payer ?", a: "Paiement à la livraison. La livraison est offerte." },
    ],
    reviews: [],
    crossSell: ["niacinamide", "collagen-marin"],
    metaTitle: "Crème Intime | Lamsa Glow",
    metaDescription:
      "Soin unifiant et apaisant pour zones sensibles et de frottement : aisselles, coudes, genoux, maillot. 239 DH, livraison offerte.",
  },
  "collagen-marin": {
    nameEn: "Marine Collagen — Inner Beauty",
    heading: "La beauté intérieure se choisit avec la même clarté : un pot lisible, et une mention juste.",
    sub: "Complément alimentaire en poudre, à base de collagène marin hydrolysé, en pot de 250 g. Un geste intérieur, dans le cadre d'une alimentation variée et équilibrée.",
    need: "Routine intérieure, pot de 250 g",
    forWhom:
      "Pour vous, si vous voulez compléter les soins extérieurs par un geste simple, et si vous préférez lire la mention légale avant de commander.",
    destined:
      "Complément alimentaire à base de collagène marin. Il s'inscrit dans une alimentation variée et équilibrée. Ce n'est pas un médicament, et il ne remplace pas un avis médical.",
    ingredientsNote:
      "Collagène marin hydrolysé, vitamine C (acide ascorbique), gomme arabique, arôme naturel selon la version, édulcorant naturel : stevia. Pot de 250 g. Dissoudre 1 cuillère de 5 g dans un verre d'eau ou de jus, une fois par jour. Ne pas dépasser la dose journalière recommandée. Tenir hors de portée des enfants.",
    emoji: "",
    rating: 0,
    reviewsCount: 0,
    scarcity: "",
    gallery: ["Pot 250g", "Poudre", "Préparation", "Routine"],
    galleryShots: [
      { src: "/images/products/collagen-marin.jpg", label: "Pot 250g" },
      { src: "/images/products/collagen-marin-texture.jpg", label: "Poudre" },
      { src: "/images/products/collagen-marin-preparation.jpg", label: "Préparation" },
      { src: "/images/products/collagen-marin-routine.jpg", label: "Routine" },
    ],
    howtoImage: "/images/products/collagen-marin-preparation.jpg",
    bullets: [
      "Collagène marin hydrolysé, pot de 250 g",
      "Complément alimentaire, pas un médicament",
      "Ne se substitue pas à une alimentation variée et équilibrée",
      "199 DH · livraison offerte · paiement à la livraison",
    ],
    valueProps: ["Pot 250 g", "Collagène marin", "Geste quotidien", "Paiement à la livraison"],
    problem:
      "Les soins extérieurs ne disent pas tout d'une routine. Un geste intérieur peut s'y ajouter, à condition d'être clair : ce que c'est, comment le préparer, et ce que le produit n'est pas. Le collagène marin se présente ainsi.",
    pains: [
      "Je veux un complément simple à comprendre",
      "Je veux lire la mention légale avant de commander",
      "Je préfère un geste quotidien, lisible",
    ],
    stats: [
      { value: "250 g", label: "pot" },
      { value: "5 g", label: "cuillère" },
      { value: "1×", label: "par jour" },
      { value: "199 DH", label: "livraison offerte" },
    ],
    results: [
      {
        when: "Pendant la prise",
        text: "Le geste est quotidien : une cuillère de 5 g, dissoute dans un verre d'eau ou de jus. Les résultats varient d'une personne à l'autre.",
      },
      {
        when: "Avec l'alimentation",
        text: "Le complément ne remplace pas une alimentation variée et équilibrée. Il s'y ajoute, sans s'y substituer.",
      },
    ],
    howto: {
      title: "Mode d'emploi",
      subtitle: "Une cuillère, un verre, une fois par jour.",
      frequency: "Une fois par jour",
      timeNeeded: "Quelques secondes",
      steps: [
        { title: "Lisez l'emballage", body: "Respectez la dose indiquée. N'augmentez pas la prise." },
        { title: "Prélevez 5 g", body: "Une cuillère, comme indiqué sur l'emballage." },
        { title: "Dissolvez", body: "Dans un verre d'eau ou de jus." },
        { title: "Une fois par jour", body: "Le complément ne se substitue pas à une alimentation variée." },
      ],
      tip: "Tenir hors de portée des enfants. Ne pas dépasser la dose journalière recommandée. Demandez l'avis d'un médecin en cas de grossesse, d'allaitement ou de traitement.",
      ritualLine: "La cure de 2 mois réunit deux pots à 299 DH. Le Duo Glow associe le collagène à un soin au choix, à 349 DH.",
    },
    expert: {
      name: "Lamsa Glow",
      title: "Maison de soin",
      quote: "Un complément inspire confiance lorsqu'il dit sa nature, sa dose, et sa limite : ce n'est pas un médicament.",
    },
    benefits: [
      {
        title: "Un geste que l'on peut suivre",
        body: "Un pot de 250 g, une cuillère de 5 g, un verre d'eau ou de jus, une fois par jour. Le format est lisible. La cure de 2 mois prolonge le geste à 299 DH.",
        imageLabel: "Collagène Marin",
        image: "/images/products/collagen-marin-preparation.jpg",
        imageAspect: "portrait",
      },
      {
        title: "La mention fait partie du soin",
        body: "Complément alimentaire à base de collagène marin. Ne se substitue pas à une alimentation variée et équilibrée. Ce produit n'est pas un médicament. Tenir hors de portée des enfants.",
        imageLabel: "Collagène Marin",
        image: "/images/products/collagen-marin-format.jpg",
        imageAspect: "portrait",
      },
    ],
    science: [
      {
        title: "Collagène marin",
        body: "Complément alimentaire, dans le cadre d'une alimentation équilibrée. Aucune promesse de médicament.",
        stat: "Complément",
      },
      {
        title: "Pot 250 g",
        body: "Un pot de poudre, avec une cuillère de 5 g, pour un geste quotidien lisible.",
        stat: "250 g",
      },
      {
        title: "Mention obligatoire",
        body: "Ce produit n'est pas un médicament. Tenir hors de portée des enfants.",
        stat: "Conformité",
      },
    ],
    materials: [
      { label: "Composition", value: "Collagène marin hydrolysé" },
      { label: "Format", value: "Pot 250 g" },
      { label: "Catégorie", value: "Complément alimentaire" },
    ],
    certificates: [],
    specs: [
      { label: "Contenance", value: "250 g" },
      { label: "Prix", value: "199 DH · livraison offerte" },
      { label: "Paiement", value: "À la livraison" },
    ],
    faq: [
      { q: "Comment le prendre ?", a: "Dissoudre 1 cuillère de 5 g dans un verre d'eau ou de jus, une fois par jour, sans augmenter la dose." },
      {
        q: "Est-ce un médicament ?",
        a: "Non. C'est un complément alimentaire. Il ne se substitue pas à une alimentation variée et équilibrée. Ce produit n'est pas un médicament. Tenir hors de portée des enfants.",
      },
      { q: "Puis-je prendre une cure de 2 mois ?", a: "Oui. Deux pots de 250 g, 299 DH, livraison offerte." },
      { q: "Comment payer ?", a: "Paiement à la livraison. La livraison est offerte." },
    ],
    reviews: [],
    crossSell: ["masque-cheveux", "niacinamide"],
    metaTitle: "Collagène Marin — Beauté Intérieure | Lamsa Glow",
    metaDescription:
      "Complément alimentaire en poudre à base de collagène marin, pot de 250 g, 199 DH. Livraison offerte. Ce produit n'est pas un médicament.",
    legalNotice:
      "Complément alimentaire à base de collagène marin. Ne se substitue pas à une alimentation variée et équilibrée. Ce produit n'est pas un médicament. Tenir hors de portée des enfants.",
  },
};

export const products: Product[] = catalogProducts.map((item) => {
  const detail = copy[item.slug];
  return {
    ...detail,
    slug: item.slug,
    sku: item.sku,
    name: item.name,
    format: item.format,
    image: productImage(item.slug),
    placeholderLabel: productPlaceholderLabel(item.slug),
    price: item.price,
    benefits: detail.benefits.map((benefit) => ({
      ...benefit,
      image: benefit.image || productImage(item.slug),
    })),
  };
});

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getCrossSell(slug: string): Product[] {
  const product = getProduct(slug);
  if (!product) return products.filter((item) => item.slug !== slug);
  return product.crossSell.map((item) => getProduct(item)).filter(Boolean) as Product[];
}

export function allSlugs(): string[] {
  return products.map((product) => product.slug);
}

export { catalogBySlug };
