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
  /** Optional section image; falls back to product.image */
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
  emoji: string;
  image: string;
  price: number;
  rating: number;
  reviewsCount: number;
  scarcity: string;
  gallery: string[];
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
};

export const products: Product[] = [
  {
    slug: "keratin-collagen-mask",
    sku: "lam-KCM7429",
    name: "Masque Kératine Collagène",
    nameEn: "Lamsa Keratin Collagen Mask",
    heading: "Dès le premier lavage… des cheveux plus souples, plus brillants, comme en salon",
    sub: "Masque à l'huile d'argan marocaine, collagène et kératine — 470 g, format salon. Réparation d'apparence, nutrition et brillance, chez vous, en toute intimité.",
    emoji: "🧴",
    image: "/images/products/keratin-collagen-mask.jpg?v=5",
    price: 219,
    rating: 4.9,
    reviewsCount: 2140,
    scarcity: "Le lot de cette semaine s'épuise — plus de 470 commandes en 7 jours",
    gallery: ["Pot 470 g", "Texture crème", "Pendant l'application", "Douceur après le lavage"],
    bullets: [
      "3 actifs dans un seul pot : kératine + collagène + huile d'argan marocaine",
      "Plus de douceur, plus de brillance, moins de frisottis dès le premier lavage (les résultats varient)",
      "Sans sulfates ni parabènes · doux pour les cheveux colorés",
      "ISO 22716 · GMPC · COA · MSDS — des certificats avant de payer",
    ],
    valueProps: ["Sensation salon", "Science des actifs", "Certificats clairs", "Payez à la porte"],
    problem:
      "Vous connaissez cette sensation ? Les cheveux sont secs, ternes, difficiles à coiffer après la chaleur, la coloration ou une journée sous le foulard. Le salon soulage deux jours, puis tout recommence — avec une facture qui ne s'arrête pas.",
    pains: [
      "Mes cheveux paraissent fatigués… ils ne se coiffent plus comme avant",
      "Chaque occasion = salon + budget + attente",
      "Les sérums bon marché disparaissent au premier lavage",
      "Je veux une douceur salon, chez moi, avec des certificats rassurants avant de payer",
    ],
    stats: [
      { value: "470 g", label: "vrai format salon" },
      { value: "2–3×", label: "par semaine pour plus de douceur" },
      { value: "+2 100", label: "avis vérifiés" },
      { value: "4,9/5", label: "satisfaction clientes" },
    ],
    results: [
      { when: "Dès le premier lavage", text: "Toucher plus doux, moins de frisottis, et une brillance visible dans le miroir." },
      { when: "Les deux premières semaines", text: "Démêlage plus facile, fourches moins visibles, cheveux plus disciplinés avec la régularité." },
      { when: "4 à 8 semaines", text: "Une routine stable à la maison — et l'envie de recommander avant même la fin du pot." },
    ],
    howto: {
      title: "Mode d'emploi — aussi simple qu'en salon",
      subtitle: "4 étapes claires pour savoir exactement quoi faire à la réception.",
      frequency: "2 à 3 fois par semaine",
      timeNeeded: "10 à 15 minutes",
      steps: [
        {
          title: "Lavez vos cheveux comme d'habitude",
          body: "Shampooing doux, rincez bien, puis essorez l'excès d'eau avec une serviette — les cheveux doivent être humides, pas trempés.",
        },
        {
          title: "Répartissez le masque des longueurs aux pointes",
          body: "Prenez une noisette généreuse, selon la longueur. Insistez sur les pointes et les zones abîmées — évitez le cuir chevelu s'il est gras.",
        },
        {
          title: "Laissez poser 10 minutes",
          body: "Couvrez d'une serviette si vous le souhaitez. Ne rincez pas avant 10 minutes — c'est le temps de nutrition.",
        },
        {
          title: "Rincez soigneusement et séchez en douceur",
          body: "Rincez à l'eau tiède jusqu'à disparition de la texture. Démêlez au peigne à dents larges et poursuivez votre routine.",
        },
      ],
      tip: "Première fois ? Commencez par deux fois par semaine. Le résultat vient de la régularité, pas de la quantité. Les résultats varient selon les cheveux.",
      ritualLine: "Après le masque : vaporisez la brume avant de sortir, et complétez de l'intérieur avec les gummies pendant 30 jours — une routine plus complète, avec une meilleure offre à 2 ou 3 articles.",
    },
    expert: {
      name: "Mme Rahaf El Otmani",
      title: "Experte coiffure certifiée",
      quote:
        "Quand les cheveux sont fatigués par la chaleur, la coloration et le quotidien, des protéines comme la kératine et le collagène, associées à l'huile d'argan, aident à retrouver douceur et brillance — à condition d'une formule issue d'une usine ISO 22716 et d'un usage régulier. Ce n'est pas de la magie, c'est du soin.",
    },
    benefits: [
      {
        title: "Une réparation qui se sent, pas seulement qui se dit",
        body: "La kératine et le collagène soutiennent l'apparence des fibres abîmées et réduisent la sensation de casse grâce à une hydratation profonde.",
        imageLabel: "Réparation",
        image: "/images/products/keratin-collagen-mask-repair-section.jpg?v=5",
        imageAspect: "portrait",
        imageFit: "cover",
      },
      {
        title: "La brillance de l'argan marocain",
        body: "L'huile d'argan retient l'hydratation et apporte une brillance salon — sans quitter la maison.",
        imageLabel: "Brillance",
        image: "/images/products/keratin-collagen-mask-shine.png?v=5",
        imageAspect: "portrait",
        imageFit: "cover",
      },
      {
        title: "Une formule propre, digne de confiance",
        body: "Sans sulfates ni parabènes · douce pour la coloration · soutenue par ISO 22716, MSDS et COA.",
        imageLabel: "Certificats",
        image: "/images/products/keratin-collagen-mask-clean-section.jpg?v=5",
        imageAspect: "portrait",
        imageFit: "cover",
      },
    ],
    science: [
      {
        title: "Kératine — la protéine de la fibre",
        body: "Elle comble l'apparence des zones abîmées et redonne une sensation de douceur et de densité visuelle avec un usage régulier.",
        stat: "Réparation d'apparence",
      },
      {
        title: "Collagène — souplesse et brillance",
        body: "Il soutient le toucher du cheveu et réduit la sensation de rugosité après la chaleur et les lavages répétés.",
        stat: "Moins de rugosité",
      },
      {
        title: "Argan marocain + ISO 22716",
        body: "Nutrition et hydratation, issues d'une usine cosmétique aux standards GMPC — pas d'un pot sans origine.",
        stat: "Usine certifiée",
      },
    ],
    materials: [
      { label: "Actifs", value: "Collagène · kératine · huile d'argan marocaine" },
      { label: "Formule", value: "Sans sulfates ni parabènes · douce pour la coloration" },
      { label: "Usage", value: "Après le lavage — laisser 10 minutes puis rincer" },
    ],
    certificates: ["ISO 22716", "GMPC", "COA", "MSDS"],
    specs: [
      { label: "Contenance", value: "470 g — pot format salon" },
      { label: "Type", value: "Masque kératine et collagène (à rincer)" },
      { label: "Certificats", value: "ISO 22716 · GMPC · MSDS · COA" },
      { label: "Convient à", value: "Cheveux abîmés / secs / colorés · usage quotidien" },
      { label: "Garantie", value: "Retour 30 jours — paiement à la livraison" },
    ],
    faq: [
      {
        q: "Comment utiliser le masque exactement ?",
        a: "Après le lavage, sur cheveux humides : répartissez des longueurs aux pointes, laissez 10 minutes, puis rincez. 2 à 3 fois par semaine suffisent pour la plupart des clientes.",
      },
      {
        q: "Est-ce que cela traite la chute ou fait pousser les cheveux ?",
        a: "Non, en toute franchise. C'est un soin cosmétique : nutrition, réparation d'apparence, douceur et brillance. Ce n'est ni un traitement médical ni un produit de repousse.",
      },
      {
        q: "Pourquoi lui faire confiance si je paie à la porte ?",
        a: "Parce que les certificats sont là (ISO 22716 · GMPC · COA · MSDS), la garantie est de 30 jours, et vous payez après avoir vérifié le colis. La confiance repose sur des preuves, pas sur la pression.",
      },
      {
        q: "Combien de fois l'utiliser ?",
        a: "Deux à trois fois par semaine. La régularité compte plus que la quantité. Les résultats varient selon les cheveux.",
      },
      {
        q: "Quand arrive la commande à Casablanca, Rabat ou Marrakech ?",
        a: "En général 24 à 72 heures dans les grandes villes, et 3 à 5 jours ouvrés ailleurs, avec confirmation avant l'expédition.",
      },
      {
        q: "Comment payer ?",
        a: "Paiement à la livraison uniquement — vous recevez, vous vérifiez, puis vous payez le livreur.",
      },
    ],
    reviews: [
      {
        name: "Nour",
        city: "Casablanca",
        stars: 5,
        verified: true,
        text: "Je détestais démêler mes cheveux. Dès le premier lavage, ils étaient plus souples et plus brillants. Le pot est grand et donne vraiment une impression premium.",
      },
      {
        name: "Rim",
        city: "Rabat",
        stars: 4.5,
        verified: true,
        text: "La coloration avait abîmé mes cheveux et je me méfiais des produits en ligne. Quand j'ai vu ISO et MSDS, j'ai confirmé. La brillance est revenue — je paie à la porte, sereine.",
      },
      {
        name: "Sara",
        city: "Marrakech",
        stars: 5,
        verified: true,
        text: "Avant les fiançailles, je n'avais pas le temps d'aller au salon. Ce masque m'a permis de sortir soignée de chez moi. On me demande ce que j'utilise.",
      },
      {
        name: "Chaimae",
        city: "Fès",
        stars: 4,
        verified: true,
        text: "La texture est riche et le parfum élégant. Ce n'est pas magique le premier jour, mais dès le deuxième et le troisième lavage la différence est nette. J'ai recommandé avant la fin du pot.",
      },
    ],
    crossSell: ["hair-perfume-mist", "hair-skin-nails-gummies"],
    metaTitle: "Masque Kératine Collagène — argan marocain | Douceur dès le premier lavage",
    metaDescription:
      "Masque kératine et collagène à l'huile d'argan marocaine — douceur et brillance salon chez vous. ISO 22716 · MSDS · COA · Paiement à la livraison · Garantie 30 jours.",
  },
  {
    slug: "hair-perfume-mist",
    sku: "lam-HMP3841",
    name: "Brume Parfum Cheveux",
    nameEn: "Lamsa Hair Perfume Mist",
    heading: "Avant de sortir… un sillage miel et rose qui reste élégant toute la journée",
    sub: "Brume parfum cheveux longue tenue — miel et rose, avec jojoba et argan. Légère, sans alourdir, pensée pour la fraîcheur et la confiance.",
    emoji: "🌸",
    image: "/images/products/hair-perfume-mist.png?v=2",
    price: 149,
    rating: 4.8,
    reviewsCount: 1860,
    scarcity: "127 flacons écoulés cette semaine — le stock actuel est limité",
    gallery: ["Flacon 88 ml", "Coffret miel et rose", "Brume fine", "Avant l'occasion"],
    bullets: [
      "Sillage miel et rose élégant — une tenue qui rassure toute la journée",
      "Jojoba + argan : une brume légère qui ne colle pas et n'alourdit pas les longueurs",
      "88 ml — un format qui dure et se recommande vite (3 à 6 semaines)",
      "ISO 22716 · GMPC · MSDS — un vrai parfum cheveux, pas une brume corps bas de gamme",
    ],
    valueProps: ["Confiance sociale", "Pensée pour le quotidien", "Tenue légère", "Réachat facile"],
    problem:
      "Avant le travail ou une occasion, le parfum corps paraît trop lourd, ou les cheveux perdent leur fraîcheur trop vite. Vous voulez une touche élégante et discrète — pas un produit qui fait bon marché.",
    pains: [
      "Mes cheveux perdent leur fraîcheur trop vite… et je me sens gênée",
      "J'ai peur de l'odeur avant une réunion ou une invitation",
      "Les brumes corps alourdissent ou ne tiennent pas sur les cheveux",
      "Je veux une fraîcheur qui me permet de sortir confiante — avec des certificats, pas au hasard",
    ],
    stats: [
      { value: "88 ml", label: "flacon élégant" },
      { value: "3–6 sem.", label: "cycle de réachat" },
      { value: "+1 800", label: "avis clientes" },
      { value: "4,8/5", label: "satisfaction clientes" },
    ],
    results: [
      { when: "Dès la première vaporisation", text: "Fraîcheur immédiate — un sillage miel et rose avant même d'ouvrir la porte." },
      { when: "Dans la journée", text: "Tenue légère, sans effet collant ni sensation grasse." },
      { when: "Toutes les 3 à 6 semaines", text: "Le flacon se termine et vous recommandez — une routine de confiance qui ne s'interrompt pas." },
    ],
    howto: {
      title: "Mode d'emploi — avant de sortir",
      subtitle: "Quelques secondes… et une confiance immédiate. Suivez les étapes pour une tenue sans lourdeur.",
      frequency: "Tous les jours ou avant chaque sortie",
      timeNeeded: "Moins d'une minute",
      steps: [
        {
          title: "Cheveux secs ou presque secs",
          body: "Le meilleur résultat s'obtient sur cheveux propres et secs. Si vous venez de les laver, attendez qu'ils soient presque secs.",
        },
        {
          title: "Secouez légèrement le flacon",
          body: "Un geste doux avant de vaporiser, pour bien répartir la formule.",
        },
        {
          title: "Vaporisez à 20–30 cm",
          body: "2 à 3 pressions sur les longueurs et les pointes — pas directement sur le cuir chevelu. Bougez les cheveux pendant la vaporisation.",
        },
        {
          title: "Laissez poser une minute, puis sortez",
          body: "Laissez le sillage se fixer. Pour une touche plus présente avant une occasion, revaporisez légèrement sur les pointes uniquement.",
        },
      ],
      tip: "Moins, c'est mieux — trop de brume alourdit. Convient au travail, à l'université et aux occasions. Formule légère, pensée pour le quotidien.",
      ritualLine: "La meilleure routine : masque 2 à 3 fois par semaine pour la douceur, et brume chaque jour avant de sortir. Ajoutez les gummies pour un soutien de 30 jours et une meilleure offre.",
    },
    expert: {
      name: "Mme Liane El Idrissi",
      title: "Experte parfums et soins capillaires",
      quote:
        "Une brume cheveux doit rester légère et non grasse. Un sillage miel et rose avec des huiles légères comme le jojoba et l'argan apporte fraîcheur et confiance sans alourdir les longueurs — c'est la vraie différence avec une brume corps générique.",
    },
    benefits: [
      {
        title: "La confiance avant d'ouvrir la porte",
        body: "Une vaporisation avant le travail ou l'occasion — un sillage qui vous fait sentir soignée et sûre de vous.",
        imageLabel: "Confiance",
        image: "/images/products/hair-perfume-mist-confidence-section.jpg?v=3",
        imageAspect: "square",
        imageFit: "cover",
      },
      {
        title: "Pensée pour le quotidien, pas par hasard",
        body: "Une formule légère qui tient face à la chaleur et à l'humidité de la journée, sans lourdeur.",
        imageLabel: "Tenue légère",
        image: "/images/products/hair-perfume-mist-hijab-section.jpg?v=2",
        imageAspect: "portrait",
        imageFit: "cover",
      },
      {
        title: "Un soin léger avec le parfum",
        body: "Jojoba + argan à dose douce : une brillance délicate avec la tenue du sillage.",
        imageLabel: "MSDS",
        image: "/images/products/hair-perfume-mist-care-section.jpg?v=3",
        imageAspect: "wide",
        imageFit: "cover",
      },
    ],
    science: [
      {
        title: "Formule capillaire (pas corps)",
        body: "Elle se fixe sur la fibre plus longtemps, sans résidu collant sur les vêtements.",
        stat: "Sans lourdeur",
      },
      {
        title: "Jojoba + argan",
        body: "Des huiles légères qui nourrissent l'apparence de la fibre et ajoutent une brillance douce avec le parfum.",
        stat: "Brillance douce",
      },
      {
        title: "ISO 22716 + MSDS",
        body: "Fabrication cosmétique certifiée et fiche de sécurité des ingrédients — une transparence qui facilite la confirmation.",
        stat: "Usine certifiée",
      },
    ],
    materials: [
      { label: "Type", value: "Brume / parfum cheveux longue tenue" },
      { label: "Sillage", value: "Miel et rose (Honey & Rose)" },
      { label: "Compléments", value: "Huile de jojoba · huile d'argan" },
    ],
    certificates: ["ISO 22716", "GMPC", "COA", "MSDS"],
    specs: [
      { label: "Contenance", value: "88 ml — flacon élégant" },
      { label: "Type", value: "Parfum cheveux / brume" },
      { label: "Certificats", value: "ISO 22716 · GMPC · MSDS · COA" },
      { label: "Usage", value: "Vaporiser sur cheveux secs avant de sortir" },
      { label: "Garantie", value: "30 jours · paiement à la livraison" },
    ],
    faq: [
      {
        q: "Comment vaporiser pour un résultat élégant ?",
        a: "Sur cheveux secs, 2 à 3 pressions à 20–30 cm sur les longueurs et les pointes — pas sur le cuir chevelu. Moins, c'est mieux.",
      },
      {
        q: "Est-ce adapté au quotidien et au foulard ?",
        a: "Oui — une formule légère pensée pour rester fraîche sans lourdeur ni effet collant. Des milliers de clientes l'utilisent chaque matin avant le travail.",
      },
      {
        q: "Le produit est-il certifié ?",
        a: "Oui — certificats ISO 22716/GMPC avec COA et MSDS.",
      },
      {
        q: "Combien de temps tient le sillage ?",
        a: "Formule longue tenue — cela varie selon les cheveux et le climat. La plupart des clientes vaporisent avant de sortir et renouvellent si besoin.",
      },
      {
        q: "Comment payer ?",
        a: "Paiement à la livraison — vous recevez, vous vérifiez, puis vous payez le livreur.",
      },
    ],
    reviews: [
      {
        name: "Dounia",
        city: "Tanger",
        stars: 4.5,
        verified: true,
        text: "Je la vaporise avant chaque journée de travail. Le miel et la rose sont élégants, jamais lourds. Je me sens prête, pas pressée.",
      },
      {
        name: "Lina",
        city: "Casablanca",
        stars: 5,
        verified: true,
        text: "Bien plus agréable que les brumes corps. Le flacon est chic et les certificats m'ont permis de confirmer sans crainte.",
      },
      {
        name: "Meryem",
        city: "Rabat",
        stars: 4.5,
        verified: true,
        text: "Je l'ai prise avec le masque — la routine complète. On m'a dit que mes cheveux sentaient vraiment bon.",
      },
      {
        name: "Jihane",
        city: "Agadir",
        stars: 4,
        verified: true,
        text: "Le sillage rose et miel est délicieux. J'ai fini le flacon vite et j'ai recommandé — la fidélité devient simple quand le produit résout un vrai quotidien.",
      },
    ],
    crossSell: ["keratin-collagen-mask", "hair-skin-nails-gummies"],
    metaTitle: "Brume Parfum Cheveux — miel et rose | Tenue et confiance",
    metaDescription:
      "Parfum cheveux longue tenue miel et rose, avec jojoba et argan. ISO 22716 · MSDS · Paiement à la livraison.",
  },
  {
    slug: "hair-skin-nails-gummies",
    sku: "lam-HSN9258",
    name: "Gummies Beauté Cheveux Peau Ongles",
    nameEn: "Lamsa Hair Skin Nails Gummies",
    heading: "De l'intérieur… des cheveux, une peau et des ongles qui paraissent plus forts en 30 jours",
    sub: "Gummies collagène + kératine + biotine — 60 gummies gourmands. Un soutien d'apparence quotidien qui complète le masque, issu d'une usine GMP — pas un traitement médical.",
    emoji: "🍬",
    image: "/images/products/hair-skin-nails-gummies.png?v=2",
    price: 199,
    rating: 4.8,
    reviewsCount: 1520,
    scarcity: "Lot de lancement — quantité limitée ce mois-ci",
    gallery: ["La boîte", "60 gummies", "Routine 30 jours", "Cheveux, peau et ongles"],
    bullets: [
      "3 en 1 : collagène + kératine + biotine dans un gummy quotidien",
      "Soutien de l'apparence des cheveux, de la peau et des ongles de l'intérieur (les résultats varient)",
      "60 gummies ≈ cycle de 30 jours — facile à tenir",
      "GMP · ISO 22000 · HACCP · COA — un complément transparent, pas de la magie",
    ],
    valueProps: ["Soutien de l'intérieur", "GMP clair", "Engagement 30 jours", "Complète le masque"],
    problem:
      "Les crèmes et masques agissent de l'extérieur… mais les ongles cassent et les cheveux paraissent fragiles de l'intérieur. Vous voulez une routine simple de 30 jours, avec des certificats, sans comprimés amers et sans promesses médicales.",
    pains: [
      "Mes ongles cassent et mes cheveux paraissent faibles malgré les sérums",
      "J'en ai assez des compléments sans origine et des prix flous",
      "Je veux un geste simple — un gummy, pas un protocole compliqué",
      "Je veux compléter le masque : de l'extérieur + de l'intérieur",
    ],
    stats: [
      { value: "60 gummies", label: "cycle ≈ 30 jours" },
      { value: "3 en 1", label: "collagène · kératine · biotine" },
      { value: "+1 500", label: "avis clientes" },
      { value: "4,8/5", label: "satisfaction clientes" },
    ],
    results: [
      { when: "Semaines 1–2", text: "Vous installez une habitude quotidienne facilement — un gummy plutôt qu'un comprimé difficile à avaler." },
      { when: "Autour de 30 jours", text: "Beaucoup de clientes remarquent des ongles moins cassants et des cheveux d'apparence plus forte — les résultats sont individuels." },
      { when: "Chaque mois", text: "Vous recommandez avant la fin de la boîte — une fidélité née d'une routine, pas d'une publicité." },
    ],
    howto: {
      title: "Mode d'emploi — un gummy chaque jour",
      subtitle: "Une routine simple de 30 jours, pour tenir sans se demander comment faire.",
      frequency: "Deux fois par jour (ou selon l'emballage)",
      timeNeeded: "10 secondes",
      steps: [
        {
          title: "Choisissez un horaire fixe",
          body: "Par exemple après le petit-déjeuner et après le dîner — la même heure chaque jour facilite les 30 jours.",
        },
        {
          title: "Un gummy… à mâcher tranquillement",
          body: "Prenez le gummy selon les indications de l'emballage (en général 1 gummy × 2 par jour). N'augmentez pas la dose en espérant un résultat plus rapide.",
        },
        {
          title: "Tenez 30 jours sans interruption",
          body: "Le soutien d'apparence de l'intérieur demande de la régularité. Mettez un rappel, ou laissez la boîte près de l'eau.",
        },
        {
          title: "Associez-le au soin extérieur",
          body: "Les gummies soutiennent de l'intérieur — le masque répare de l'extérieur. Ensemble, la routine devient plus claire pour beaucoup de clientes.",
        },
      ],
      tip: "Complément alimentaire cosmétique — pas un traitement médical ni un traitement de la chute. En cas de condition de santé ou de grossesse, demandez l'avis d'un professionnel. Les résultats varient.",
      ritualLine: "La confirmation la plus solide : gummies + masque (+ brume). 2 articles à 329 DH ou la routine complète à 499 DH — économisez et payez à la porte.",
    },
    expert: {
      name: "Mme Hind El Fassi",
      title: "Spécialiste nutrition beauté",
      quote:
        "La biotine, la kératine et le collagène font partie des actifs les plus connus des compléments beauté pour soutenir l'apparence des cheveux, de la peau et des ongles. L'essentiel : une usine GMP/ISO 22000, 30 jours de régularité, et un discours honnête — sans promesse de traitement de la chute.",
    },
    benefits: [
      {
        title: "Il complète le masque, il ne le remplace pas",
        body: "Le masque répare de l'extérieur, les gummies soutiennent de l'intérieur — une routine complète pour cheveux, peau et ongles.",
        imageLabel: "De l'intérieur",
        image: "/images/products/hair-skin-nails-gummies-complete-section.jpg?v=3",
        imageAspect: "wide",
        imageFit: "cover",
      },
      {
        title: "Facile à tenir tout le mois",
        body: "Des gummies au goût agréable — les 30 jours deviennent une habitude, pas une contrainte.",
        imageLabel: "Simplicité",
        image: "/images/products/hair-skin-nails-gummies-habit-section.jpg?v=3",
        imageAspect: "wide",
        imageFit: "cover",
      },
      {
        title: "Des certificats avant de commencer",
        body: "GMP + ISO 22000/HACCP + COA — nous ne vendons pas des gummies sans origine.",
        imageLabel: "GMP",
        image: "/images/products/hair-skin-nails-gummies-certs-section.jpg?v=2",
        imageAspect: "hero",
        imageFit: "cover",
      },
    ],
    science: [
      {
        title: "Biotine (vitamine B7)",
        body: "Elle contribue à la voie naturelle de production de kératine — base de l'apparence de force des cheveux et des ongles.",
        stat: "Soutien kératine",
      },
      {
        title: "Collagène + kératine",
        body: "Des protéines de structure qui soutiennent l'apparence des cheveux, de la peau et des ongles dans le cadre d'une alimentation équilibrée.",
        stat: "3 actifs",
      },
      {
        title: "Fabrication alimentaire certifiée",
        body: "Bonnes pratiques GMP et standards de sécurité alimentaire (ISO 22000 / HACCP) + certificat d'analyse du lot.",
        stat: "GMP · COA",
      },
    ],
    materials: [
      { label: "Actifs principaux", value: "Collagène · kératine · biotine" },
      { label: "Forme", value: "Gummies (60 unités / environ 30 jours)" },
      { label: "Catégorie", value: "Complément alimentaire — usage cosmétique général" },
    ],
    certificates: ["GMP", "ISO 22000", "HACCP", "COA"],
    specs: [
      { label: "Boîte", value: "60 gummies — cycle d'environ 30 jours" },
      { label: "Formule", value: "Collagène + kératine + biotine" },
      { label: "Certificats", value: "GMP · ISO 22000 · HACCP · COA" },
      { label: "Avertissement", value: "Pas un traitement médical · les résultats varient" },
      { label: "Garantie", value: "30 jours · paiement à la livraison" },
    ],
    faq: [
      {
        q: "Comment prendre les gummies ?",
        a: "En général un gummy deux fois par jour (suivez l'emballage), à la même heure, pendant environ 30 jours. N'augmentez pas la dose. Complément alimentaire, pas traitement médical.",
      },
      {
        q: "Est-ce que cela traite la chute ?",
        a: "Non. C'est un complément alimentaire pour soutenir l'apparence des cheveux, de la peau et des ongles. Nous ne faisons aucune promesse médicale.",
      },
      {
        q: "Le produit est-il certifié ?",
        a: "Oui — nous exigeons GMP, ISO 22000/HACCP et COA. Nous n'affichons une autorisation officielle qu'après enregistrement réel.",
      },
      {
        q: "Quand voir une différence ?",
        a: "En général avec une régularité d'environ 30 jours ou plus. Les résultats varient selon la personne et l'alimentation.",
      },
      {
        q: "Comment payer ?",
        a: "Paiement à la livraison partout au Maroc — vérifiez, puis payez.",
      },
    ],
    reviews: [
      {
        name: "Amal",
        city: "Casablanca",
        stars: 4.5,
        verified: true,
        text: "Après environ un mois, mes ongles cassaient moins. Ce qui m'a convaincue : GMP, COA et paiement à la porte — pas des slogans.",
      },
      {
        name: "Hind",
        city: "Rabat",
        stars: 5,
        verified: true,
        text: "Plus simple que tous les comprimés que j'ai essayés. Avec le masque, ma routine est complète, de l'extérieur et de l'intérieur.",
      },
      {
        name: "Nora",
        city: "Marrakech",
        stars: 4,
        verified: true,
        text: "Le goût est agréable et la boîte est soignée. Conseil : tenez un mois entier, n'attendez pas un miracle en une semaine.",
      },
      {
        name: "Lamiae",
        city: "Kénitra",
        stars: 4.5,
        verified: true,
        text: "J'ai recommandé la deuxième boîte avant la fin de la première. Quand les certificats sont clairs, la fidélité devient naturelle.",
      },
    ],
    crossSell: ["keratin-collagen-mask", "hair-perfume-mist"],
    metaTitle: "Gummies Beauté — collagène kératine biotine | GMP",
    metaDescription:
      "Gummies collagène + kératine + biotine pour soutenir l'apparence des cheveux, de la peau et des ongles. GMP · COA · Paiement à la livraison · Garantie 30 jours.",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCrossSell(slug: string): Product[] {
  const p = getProduct(slug);
  if (!p) return products.filter((x) => x.slug !== slug);
  return p.crossSell.map((s) => getProduct(s)).filter(Boolean) as Product[];
}

export function allSlugs(): string[] {
  return products.map((p) => p.slug);
}
