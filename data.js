// Fiches des plantes.
// Sources principales : monographies de l'Agence européenne du médicament (EMA / HMPC),
// ESCOP, Pharmacopée française. Usages présentés comme « traditionnels » sauf mention contraire.
// Mois : 1 = janvier … 12 = décembre. Périodes indicatives pour la France tempérée de plaine.

window.PROPRIETES = {
  digestion: "Digestion",
  sommeil: "Sommeil & stress",
  respiration: "Toux & rhume",
  gorge: "Bouche & gorge",
  peau: "Peau & plaies",
  articulations: "Articulations & muscles",
  urinaire: "Voies urinaires",
  coeur: "Cœur & circulation",
  feminin: "Règles douloureuses",
  humeur: "Humeur"
};

window.PLANTES = [
  {
    id: "thym",
    nom: "Thym commun",
    latin: "Thymus vulgaris",
    famille: "Lamiacées",
    autresNoms: ["Farigoule", "Thym des jardins"],
    description: "Petit sous-arbrisseau très aromatique des garrigues, aux minuscules feuilles grisâtres et aux fleurs rose pâle.",
    parties: [{ partie: "Feuilles et sommités fleuries", mois: [5, 6, 7], conseil: "Couper les tiges au début de la floraison, par temps sec, en fin de matinée." }],
    proprietes: ["respiration", "gorge", "digestion"],
    usages: [
      "Toux grasse accompagnant un rhume (expectorant) — usage traditionnel reconnu par l'EMA.",
      "Gargarisme contre les petites irritations de la bouche et de la gorge.",
      "Digestion difficile, ballonnements."
    ],
    preparation: "Infusion : 1 à 2 g (1 c. à café) pour 150 ml d'eau bouillante, 10 min, 3 à 4 fois par jour.",
    precautions: [
      "L'huile essentielle est irritante : jamais pure sur la peau, pas chez l'enfant de moins de 6 ans sans avis.",
      "Grossesse et allaitement : déconseillé faute de données (en dehors de l'usage culinaire).",
      "Consulter si la toux dure plus d'une semaine, avec fièvre ou essoufflement."
    ],
    confusions: null,
    sechage: "En petits bouquets suspendus, à l'ombre et dans un endroit aéré. Effeuiller une fois sec."
  },
  {
    id: "camomille",
    nom: "Camomille allemande",
    latin: "Matricaria chamomilla",
    famille: "Astéracées",
    autresNoms: ["Matricaire camomille", "Petite camomille"],
    description: "Plante annuelle des champs et talus. Petites marguerites au cœur jaune conique et creux, très parfumées.",
    parties: [{ partie: "Capitules floraux", mois: [5, 6, 7, 8], conseil: "Cueillir les fleurs bien ouvertes, 3 à 5 jours après l'épanouissement." }],
    proprietes: ["digestion", "sommeil", "peau", "gorge"],
    usages: [
      "Troubles digestifs légers avec ballonnements et petits spasmes — usage traditionnel (EMA).",
      "Petites inflammations de la bouche et de la gorge (bain de bouche).",
      "Usage externe : petites irritations de la peau.",
      "Aide à la détente le soir."
    ],
    preparation: "Infusion : 1 à 3 g (1 c. à soupe) pour 150 ml d'eau bouillante, 5 à 10 min, couvert, 3 à 4 fois par jour.",
    precautions: [
      "Allergie possible chez les personnes sensibles aux Astéracées (ambroisie, armoise, arnica…).",
      "Pas d'application près des yeux.",
      "Grossesse et allaitement : demander conseil."
    ],
    confusions: "Ne pas confondre avec les matricaires et anthémis sans odeur : le cœur de la vraie camomille est creux quand on le coupe.",
    sechage: "Étaler les fleurs en couche fine sur un tamis ou du papier, à l'ombre. Sécher rapidement pour garder la couleur."
  },
  {
    id: "melisse",
    nom: "Mélisse officinale",
    latin: "Melissa officinalis",
    famille: "Lamiacées",
    autresNoms: ["Citronnelle", "Herbe au citron"],
    description: "Plante vivace aux feuilles ovales, gaufrées, dentées, à forte odeur citronnée quand on les froisse.",
    parties: [{ partie: "Feuilles", mois: [6, 7, 8], conseil: "Récolter juste avant la floraison, quand l'odeur est la plus forte. Deux coupes possibles dans l'été." }],
    proprietes: ["sommeil", "digestion"],
    usages: [
      "Stress léger, nervosité et aide à l'endormissement — usage traditionnel (EMA).",
      "Troubles digestifs légers avec spasmes et ballonnements."
    ],
    preparation: "Infusion : 1,5 à 4,5 g (1 à 2 c. à soupe) pour 150 ml d'eau bouillante, 10 min, 1 à 3 fois par jour.",
    precautions: [
      "Pas chez l'enfant de moins de 12 ans sans avis.",
      "Grossesse et allaitement : déconseillé faute de données.",
      "Prudence en cas de traitement de la thyroïde (demander conseil)."
    ],
    confusions: "Ressemble à d'autres menthes et lamiers : l'odeur nette de citron est le meilleur repère.",
    sechage: "Sécher rapidement à l'ombre (le parfum se perd vite). Conserver en bocal fermé, à l'abri de la lumière."
  },
  {
    id: "menthe",
    nom: "Menthe poivrée",
    latin: "Mentha × piperita",
    famille: "Lamiacées",
    autresNoms: [],
    description: "Menthe hybride cultivée, aux tiges souvent violacées et à l'odeur très fraîche et piquante.",
    parties: [{ partie: "Feuilles", mois: [6, 7, 8, 9], conseil: "Couper les tiges au début de la floraison, par temps sec." }],
    proprietes: ["digestion", "articulations"],
    usages: [
      "Digestion difficile, ballonnements, gaz — usage traditionnel (EMA).",
      "Huile essentielle diluée sur les tempes : maux de tête de tension (usage bien établi, EMA)."
    ],
    preparation: "Infusion : 1,5 à 3 g (1 c. à soupe) pour 150 ml d'eau bouillante, 5 à 10 min, 3 fois par jour.",
    precautions: [
      "Déconseillée en cas de reflux gastrique (brûlures d'estomac) ou de calculs biliaires.",
      "Huile essentielle : jamais chez l'enfant de moins de 6 ans, ni sur le visage d'un nourrisson (risque de spasme respiratoire).",
      "Grossesse et allaitement : infusion en quantité alimentaire uniquement."
    ],
    confusions: null,
    sechage: "En bouquets suspendus à l'ombre. Effeuiller une fois sec et conserver en bocal."
  },
  {
    id: "ortie",
    nom: "Grande ortie",
    latin: "Urtica dioica",
    famille: "Urticacées",
    autresNoms: ["Ortie dioïque"],
    description: "Plante vivace très commune près des habitations, couverte de poils urticants. Feuilles opposées, dentées, en cœur allongé.",
    parties: [
      { partie: "Jeunes feuilles (sommités)", mois: [3, 4, 5], conseil: "Cueillir les 4 à 6 premières feuilles des jeunes pousses, avec des gants, avant la floraison." },
      { partie: "Racine", mois: [9, 10, 11], conseil: "Arracher à l'automne, laver et couper en petits tronçons avant séchage." }
    ],
    proprietes: ["urinaire", "articulations"],
    usages: [
      "Feuille : favorise l'élimination urinaire, en complément pour les petits troubles urinaires — usage traditionnel (EMA).",
      "Feuille : douleurs articulaires mineures.",
      "Racine : gêne urinaire liée à une augmentation bénigne du volume de la prostate, après diagnostic médical (EMA)."
    ],
    preparation: "Infusion de feuilles : 2 à 4 g (1 à 2 c. à soupe) pour 150 ml d'eau bouillante, 10 min, 3 fois par jour. Boire beaucoup d'eau en plus.",
    precautions: [
      "Ne pas utiliser pour éliminer des œdèmes dus à une maladie du cœur ou des reins.",
      "Troubles de la prostate : toujours un diagnostic médical d'abord.",
      "Ne pas cueillir au bord des routes ou des champs traités (l'ortie accumule les nitrates)."
    ],
    confusions: "Le lamier blanc lui ressemble mais ne pique pas et porte des fleurs blanches en casque.",
    sechage: "Sécher les feuilles à plat, à l'ombre. Une fois sèches, elles ne piquent plus."
  },
  {
    id: "sureau",
    nom: "Sureau noir",
    latin: "Sambucus nigra",
    famille: "Adoxacées",
    autresNoms: ["Sureau commun"],
    description: "Arbuste des haies aux larges ombelles plates de petites fleurs crème parfumées, puis grappes de baies noires.",
    parties: [
      { partie: "Fleurs", mois: [5, 6], conseil: "Couper les ombelles bien ouvertes par temps sec ; secouer pour retirer les insectes." },
      { partie: "Baies mûres (toujours cuites)", mois: [8, 9], conseil: "Récolter les grappes entièrement noires. Retirer toutes les tiges." }
    ],
    proprietes: ["respiration"],
    usages: [
      "Fleurs : début de rhume, en favorisant la transpiration — usage traditionnel (EMA).",
      "Baies cuites : sirops et confitures, traditionnellement en période hivernale."
    ],
    preparation: "Infusion de fleurs : 2 à 5 g (1 à 2 c. à soupe) pour 150 ml d'eau bouillante, 10 min, 3 fois par jour, à boire chaud.",
    precautions: [
      "Baies crues, feuilles, tiges et écorce sont toxiques (nausées, vomissements) : ne consommer que les baies bien mûres et cuites.",
      "Consulter si la fièvre persiste plus de 3 jours."
    ],
    confusions: "DANGER : le sureau yèble (Sambucus ebulus), toxique, lui ressemble. L'yèble est une grande herbe (pas un arbuste) qui meurt l'hiver, avec des ombelles dressées et des fleurs à anthères violettes. Le sureau à grappes (baies rouges) n'est pas à utiliser non plus.",
    sechage: "Sécher les ombelles entières à l'ombre, puis égrener les fleurs. Elles doivent rester crème, pas brunes."
  },
  {
    id: "millepertuis",
    nom: "Millepertuis perforé",
    latin: "Hypericum perforatum",
    famille: "Hypéricacées",
    autresNoms: ["Herbe de la Saint-Jean", "Herbe à mille trous"],
    description: "Plante vivace des talus ensoleillés aux fleurs jaune d'or. Les feuilles, vues à contre-jour, semblent percées de petits trous translucides.",
    parties: [{ partie: "Sommités fleuries", mois: [6, 7, 8], conseil: "Couper le haut des tiges en pleine floraison (autour de la Saint-Jean), par temps sec." }],
    proprietes: ["humeur", "peau"],
    usages: [
      "Extrait standardisé : épisodes dépressifs légers à modérés — usage bien établi (EMA), sur avis médical.",
      "Infusion : fatigue nerveuse passagère — usage traditionnel.",
      "Huile rouge (macérât) en usage externe : petites brûlures, coups de soleil légers, petites plaies."
    ],
    preparation: "Huile : remplir un bocal de fleurs fraîches, couvrir d'huile d'olive, exposer au soleil 4 à 6 semaines jusqu'à ce qu'elle devienne rouge, puis filtrer.",
    precautions: [
      "INTERACTIONS GRAVES : diminue l'efficacité de nombreux médicaments (pilule contraceptive, anticoagulants, antidépresseurs, traitements du VIH, immunosuppresseurs après greffe, certains anticancéreux, digoxine…). Toujours demander à un médecin ou un pharmacien avant toute prise par voie orale.",
      "Rend la peau sensible au soleil : éviter l'exposition après la prise ou l'application.",
      "Grossesse, allaitement et enfants : déconseillé.",
      "Une dépression doit être suivie par un médecin."
    ],
    confusions: "D'autres millepertuis n'ont pas les feuilles « perforées » : vérifier à contre-jour.",
    sechage: "En bouquets suspendus à l'ombre."
  },
  {
    id: "aubepine",
    nom: "Aubépine",
    latin: "Crataegus monogyna",
    famille: "Rosacées",
    autresNoms: ["Épine blanche", "Aubépine à un style"],
    description: "Arbuste épineux des haies, couvert au printemps de fleurs blanches à étamines roses, puis de petits fruits rouges (cenelles).",
    parties: [
      { partie: "Sommités fleuries (fleurs et feuilles)", mois: [4, 5], conseil: "Cueillir les bouquets dont les fleurs commencent à s'ouvrir." },
      { partie: "Fruits", mois: [9, 10], conseil: "Récolter les cenelles bien rouges." }
    ],
    proprietes: ["coeur", "sommeil"],
    usages: [
      "Palpitations légères liées à la nervosité, une fois qu'une maladie du cœur a été écartée par un médecin — usage traditionnel (EMA).",
      "Stress léger et aide au sommeil."
    ],
    preparation: "Infusion : 1 à 1,5 g (1 c. à café) pour 150 ml d'eau bouillante, 10 min, 2 à 3 fois par jour.",
    precautions: [
      "Ne pas l'utiliser pour se soigner seul un trouble du cœur : douleur dans la poitrine, essoufflement ou jambes gonflées imposent de consulter rapidement.",
      "Prudence avec les médicaments du cœur et de la tension : demander conseil.",
      "Pas chez l'enfant de moins de 12 ans ; grossesse et allaitement déconseillés."
    ],
    confusions: "Le prunellier fleurit plus tôt (avant les feuilles), avec des fleurs blanches sans étamines roses.",
    sechage: "Sécher rapidement à l'ombre, en couche fine. Les fleurs qui brunissent ont perdu leur qualité."
  },
  {
    id: "valeriane",
    nom: "Valériane officinale",
    latin: "Valeriana officinalis",
    famille: "Caprifoliacées",
    autresNoms: ["Herbe aux chats"],
    description: "Grande plante vivace des lieux humides, aux feuilles très découpées et aux fleurs rose pâle en ombelles. La racine sèche a une odeur forte qui attire les chats.",
    parties: [{ partie: "Racine et rhizome", mois: [9, 10], conseil: "Arracher les plantes de 2 ans à l'automne, laver soigneusement et fendre les grosses racines." }],
    proprietes: ["sommeil"],
    usages: [
      "Tension nerveuse légère et troubles du sommeil — usage traditionnel et bien établi pour les extraits (EMA)."
    ],
    preparation: "Infusion ou macération : 0,3 à 3 g (1/2 à 1 c. à café) de racine coupée pour 150 ml d'eau, 1 à 3 fois par jour ; pour le sommeil, une prise 30 min à 1 h avant le coucher.",
    precautions: [
      "Peut rendre somnolent : prudence pour la conduite.",
      "Ne pas associer à l'alcool ni aux somnifères ou calmants.",
      "Pas chez l'enfant de moins de 12 ans ; grossesse et allaitement déconseillés.",
      "Consulter si les troubles du sommeil durent plus de 2 semaines."
    ],
    confusions: "Plusieurs plantes des milieux humides (ombellifères, dont certaines mortelles) ont un port proche : vérifier les feuilles opposées et l'odeur de la racine.",
    sechage: "Sécher les tronçons de racine à 35-40 °C maximum, puis conserver en bocal fermé (odeur forte)."
  },
  {
    id: "tilleul",
    nom: "Tilleul",
    latin: "Tilia cordata",
    famille: "Malvacées",
    autresNoms: ["Tilleul à petites feuilles"],
    description: "Grand arbre aux feuilles en cœur. Fleurs jaune pâle très parfumées, attachées à une longue bractée en forme de languette.",
    parties: [{ partie: "Inflorescences avec leur bractée", mois: [6, 7], conseil: "Cueillir quelques jours après l'ouverture des fleurs, par temps sec." }],
    proprietes: ["sommeil", "respiration"],
    usages: [
      "Stress léger, aide au sommeil — usage traditionnel (EMA).",
      "Rhume : favorise la transpiration."
    ],
    preparation: "Infusion : 1,5 g (1 c. à soupe) pour 150 ml d'eau bouillante, 10 min, 2 à 4 fois par jour.",
    precautions: [
      "Pas chez l'enfant de moins de 4 ans sans avis.",
      "Consulter si la fièvre ou le rhume persiste plus d'une semaine."
    ],
    confusions: "Le tilleul argenté (feuilles blanches dessous), souvent planté en ville, est moins recommandé.",
    sechage: "Étaler en couche fine à l'ombre. Bien sec, il doit rester jaune pâle et parfumé."
  },
  {
    id: "lavande",
    nom: "Lavande vraie",
    latin: "Lavandula angustifolia",
    famille: "Lamiacées",
    autresNoms: ["Lavande officinale", "Lavande fine"],
    description: "Sous-arbrisseau des montagnes du sud, aux feuilles étroites grisâtres et aux épis de fleurs bleu-violet très parfumés.",
    parties: [{ partie: "Épis floraux", mois: [7, 8], conseil: "Couper les épis quand la moitié des fleurs sont ouvertes, en fin de matinée." }],
    proprietes: ["sommeil"],
    usages: [
      "Stress léger, épuisement et aide au sommeil — usage traditionnel (EMA).",
      "Bain relaxant aux fleurs."
    ],
    preparation: "Infusion : 1 à 2 g (1 c. à café) pour 150 ml d'eau bouillante, 10 min, 1 à 3 fois par jour.",
    precautions: [
      "Pas chez l'enfant de moins de 12 ans par voie orale ; grossesse et allaitement déconseillés.",
      "L'huile essentielle ne s'avale pas sans avis professionnel."
    ],
    confusions: "Le lavandin (hybride très cultivé) et la lavande aspic sont différents ; la lavande vraie a des tiges non ramifiées.",
    sechage: "En bouquets suspendus tête en bas, à l'ombre. Égrener une fois sec."
  },
  {
    id: "romarin",
    nom: "Romarin",
    latin: "Salvia rosmarinus",
    famille: "Lamiacées",
    autresNoms: ["Rosmarinus officinalis", "Herbe aux couronnes"],
    description: "Arbrisseau méditerranéen toujours vert, aux feuilles en aiguilles vert foncé dessus, blanches dessous, et aux petites fleurs bleu pâle.",
    parties: [{ partie: "Feuilles et rameaux", mois: [3, 4, 5, 6], conseil: "Récoltable toute l'année ; plus aromatique pendant la floraison." }],
    proprietes: ["digestion", "articulations", "coeur"],
    usages: [
      "Digestion difficile — usage traditionnel (EMA).",
      "Usage externe (bain, huile de massage) : douleurs musculaires et articulaires mineures, petits troubles de la circulation."
    ],
    preparation: "Infusion : 1 à 2 g (1 c. à café) pour 150 ml d'eau bouillante, 10 min, 3 fois par jour.",
    precautions: [
      "Déconseillé en cas de calculs ou d'obstruction des voies biliaires.",
      "Huile essentielle : déconseillée chez l'enfant, la femme enceinte et les personnes épileptiques.",
      "Grossesse et allaitement : quantités culinaires uniquement."
    ],
    confusions: null,
    sechage: "En bouquets suspendus à l'ombre, puis égrener les feuilles."
  },
  {
    id: "sauge",
    nom: "Sauge officinale",
    latin: "Salvia officinalis",
    famille: "Lamiacées",
    autresNoms: ["Herbe sacrée", "Thé de Provence"],
    description: "Sous-arbrisseau aux feuilles gris-vert, épaisses, veloutées et finement ridées, aux fleurs violettes.",
    parties: [{ partie: "Feuilles", mois: [5, 6, 7], conseil: "Récolter de préférence juste avant la floraison." }],
    proprietes: ["gorge", "digestion"],
    usages: [
      "Gargarisme ou bain de bouche : inflammations de la bouche et de la gorge — usage traditionnel (EMA).",
      "Digestion difficile, ballonnements.",
      "Transpiration excessive."
    ],
    preparation: "Infusion : 1 à 2 g (1 c. à café) pour 150 ml d'eau bouillante, 10 min, 3 fois par jour. Pour un gargarisme, doubler la dose.",
    precautions: [
      "Contient de la thuyone, toxique à forte dose : ne pas dépasser les doses ni prolonger au-delà de quelques semaines.",
      "Interdite pendant la grossesse et l'allaitement, et en cas d'épilepsie.",
      "Pas chez l'enfant de moins de 18 ans par voie orale (EMA). L'huile essentielle ne doit jamais être avalée."
    ],
    confusions: "La sauge sclarée et la sauge des prés sont d'autres espèces, aux feuilles plus grandes et non argentées.",
    sechage: "Sécher les feuilles à plat ou en bouquets, à l'ombre."
  },
  {
    id: "souci",
    nom: "Souci officinal",
    latin: "Calendula officinalis",
    famille: "Astéracées",
    autresNoms: ["Calendula", "Fleur de tous les mois"],
    description: "Plante annuelle des jardins aux grandes fleurs orange ou jaune vif, qui se ferment par temps couvert.",
    parties: [{ partie: "Fleurs (capitules ou pétales)", mois: [6, 7, 8, 9, 10], conseil: "Cueillir les fleurs bien ouvertes, par temps sec ; plus on cueille, plus la plante refleurit." }],
    proprietes: ["peau", "gorge"],
    usages: [
      "Usage externe : petites inflammations de la peau (coups de soleil légers, irritations), aide à la cicatrisation des petites plaies — usage traditionnel (EMA).",
      "Bain de bouche : petites inflammations de la bouche et de la gorge."
    ],
    preparation: "Huile : faire macérer des fleurs sèches dans de l'huile d'olive ou de tournesol 3 semaines, à l'abri de la lumière, puis filtrer. Infusion pour compresse : 1 à 2 g pour 150 ml.",
    precautions: [
      "Allergie possible chez les personnes sensibles aux Astéracées.",
      "Ne pas appliquer sur une plaie profonde ou infectée : consulter."
    ],
    confusions: "Les œillets d'Inde (Tagetes), aussi orange, ont une odeur forte et ne s'utilisent pas de la même façon.",
    sechage: "Étaler les fleurs sur un tamis à l'ombre. Elles sont collantes et sèchent lentement : bien les espacer."
  },
  {
    id: "pissenlit",
    nom: "Pissenlit",
    latin: "Taraxacum officinale",
    famille: "Astéracées",
    autresNoms: ["Dent-de-lion"],
    description: "Plante vivace très commune, aux feuilles en rosette profondément dentées et aux fleurs jaunes ; tiges creuses contenant un latex blanc.",
    parties: [
      { partie: "Feuilles", mois: [3, 4, 5], conseil: "Cueillir les jeunes feuilles avant la floraison, elles sont moins amères." },
      { partie: "Racine", mois: [9, 10, 11], conseil: "Arracher à l'automne, laver et couper en morceaux." }
    ],
    proprietes: ["digestion", "urinaire"],
    usages: [
      "Racine : digestion difficile, perte d'appétit — usage traditionnel (EMA).",
      "Feuille : favorise l'élimination urinaire, en complément pour les petits troubles urinaires."
    ],
    preparation: "Décoction de racine : 3 à 4 g (1 c. à soupe) dans 150 ml d'eau, frémir 10 min, 3 fois par jour. Infusion de feuilles : 4 à 10 g pour 150 ml.",
    precautions: [
      "Contre-indiqué en cas d'obstruction des voies biliaires, de calculs biliaires, d'ulcère de l'estomac.",
      "Allergie possible aux Astéracées.",
      "Pas pour éliminer des œdèmes dus au cœur ou aux reins."
    ],
    confusions: "Plusieurs plantes proches (porcelles, crépides) ont des rosettes semblables mais des tiges ramifiées ou pleines ; elles ne sont pas toxiques.",
    sechage: "Racine : morceaux à sécher à l'air puis à 40 °C. Feuilles : à plat, à l'ombre."
  },
  {
    id: "plantain",
    nom: "Plantain lancéolé",
    latin: "Plantago lanceolata",
    famille: "Plantaginacées",
    autresNoms: ["Herbe à cinq coutures"],
    description: "Plante vivace des prés et chemins, aux feuilles en rosette, étroites, parcourues de nervures parallèles, et aux épis bruns au bout de longues tiges.",
    parties: [{ partie: "Feuilles", mois: [5, 6, 7, 8, 9], conseil: "Cueillir des feuilles saines et vertes, loin des chemins fréquentés par les chiens." }],
    proprietes: ["respiration", "gorge", "peau"],
    usages: [
      "Toux sèche et irritation de la gorge (adoucissant) — usage traditionnel (EMA).",
      "Feuille fraîche écrasée sur une piqûre d'ortie ou d'insecte — usage populaire."
    ],
    preparation: "Infusion : 2 à 4 g (1 à 2 c. à soupe) pour 150 ml d'eau bouillante, 10 min, 3 à 4 fois par jour. Ou sirop.",
    precautions: [
      "Consulter si la toux dure plus d'une semaine, avec fièvre ou essoufflement.",
      "Pas chez l'enfant de moins de 3 ans sans avis."
    ],
    confusions: "Le grand plantain (feuilles larges) s'utilise de façon proche.",
    sechage: "Sécher rapidement à plat ; les feuilles noircissent si le séchage est trop lent."
  },
  {
    id: "achillee",
    nom: "Achillée millefeuille",
    latin: "Achillea millefolium",
    famille: "Astéracées",
    autresNoms: ["Herbe aux charpentiers", "Saigne-nez"],
    description: "Plante vivace des prés, aux feuilles finement découpées en « mille » segments et aux petites fleurs blanches ou rosées groupées en plateaux.",
    parties: [{ partie: "Sommités fleuries", mois: [6, 7, 8, 9], conseil: "Couper le haut des tiges en début de floraison." }],
    proprietes: ["digestion", "feminin", "peau"],
    usages: [
      "Perte d'appétit et troubles digestifs légers avec spasmes — usage traditionnel (EMA).",
      "Petites crampes au moment des règles.",
      "Usage externe : petites plaies superficielles."
    ],
    preparation: "Infusion : 1,5 à 2 g (1 c. à café) pour 150 ml d'eau bouillante, 10 min, 3 à 4 fois par jour, entre les repas.",
    precautions: [
      "Allergie possible aux Astéracées.",
      "Grossesse et allaitement : déconseillé.",
      "Consulter si les règles sont très douloureuses ou si la douleur change."
    ],
    confusions: "DANGER : de loin, ses plateaux blancs ressemblent à des ombellifères mortelles (ciguës). Vérifier les feuilles très finement découpées, la tige non creuse et l'odeur aromatique.",
    sechage: "En bouquets suspendus à l'ombre."
  },
  {
    id: "reine-des-pres",
    nom: "Reine-des-prés",
    latin: "Filipendula ulmaria",
    famille: "Rosacées",
    autresNoms: ["Spirée ulmaire", "Ulmaire"],
    description: "Grande plante vivace des prairies humides et fossés, aux panaches mousseux de petites fleurs crème au parfum d'amande.",
    parties: [{ partie: "Sommités fleuries", mois: [6, 7, 8], conseil: "Couper les panaches au début de la floraison." }],
    proprietes: ["articulations", "respiration"],
    usages: [
      "Douleurs articulaires mineures — usage traditionnel (EMA).",
      "Complément en cas de rhume."
    ],
    preparation: "Infusion (eau frémissante, pas bouillante) : 2 à 6 g (1 à 2 c. à soupe) pour 150 ml, 10 min, 2 à 3 fois par jour.",
    precautions: [
      "Contient des dérivés de l'aspirine : contre-indiquée en cas d'allergie à l'aspirine, d'asthme lié à l'aspirine, d'ulcère, ou avec des anticoagulants.",
      "Pas chez l'enfant ni l'adolescent de moins de 18 ans (EMA) ; grossesse et allaitement déconseillés."
    ],
    confusions: null,
    sechage: "Sécher rapidement à l'ombre, en couche fine."
  },
  {
    id: "fenouil",
    nom: "Fenouil",
    latin: "Foeniculum vulgare",
    famille: "Apiacées",
    autresNoms: ["Aneth doux"],
    description: "Grande plante vivace au feuillage très fin, en filaments, et aux ombelles jaunes ; toute la plante sent l'anis.",
    parties: [{ partie: "Fruits (« graines »)", mois: [8, 9, 10], conseil: "Couper les ombelles quand les fruits virent au vert-gris ; finir de les sécher dans un sac en papier." }],
    proprietes: ["digestion", "respiration"],
    usages: [
      "Ballonnements, gaz et petits spasmes digestifs — usage traditionnel (EMA).",
      "Toux accompagnant un rhume (expectorant)."
    ],
    preparation: "Infusion : 1,5 à 2,5 g (1 c. à café) de fruits écrasés juste avant, pour 150 ml d'eau bouillante, 10 min, 3 fois par jour.",
    precautions: [
      "Grossesse et allaitement : déconseillé (estragole).",
      "Pas chez l'enfant de moins de 4 ans sans avis.",
      "Allergie possible chez les personnes sensibles au céleri ou à la carotte."
    ],
    confusions: "DANGER : famille des ombellifères, qui compte des plantes mortelles (grande ciguë, œnanthe safranée). Le fenouil se reconnaît à ses fleurs jaunes, ses feuilles en fils et sa forte odeur d'anis. Dans le doute, ne pas cueillir.",
    sechage: "Laisser finir de sécher les ombelles tête en bas dans un sac en papier, puis battre pour récupérer les fruits."
  },
  {
    id: "prele",
    nom: "Prêle des champs",
    latin: "Equisetum arvense",
    famille: "Équisétacées",
    autresNoms: ["Queue de cheval"],
    description: "Plante sans fleurs. Au printemps, des tiges brunes portent des épis ; ensuite poussent des tiges vertes stériles en forme de petits sapins, rugueuses au toucher.",
    parties: [{ partie: "Tiges vertes stériles", mois: [5, 6, 7], conseil: "Couper les tiges vertes au-dessus du sol, en évitant les milieux très humides." }],
    proprietes: ["urinaire"],
    usages: [
      "Favorise l'élimination urinaire, en complément pour les petits troubles urinaires — usage traditionnel (EMA)."
    ],
    preparation: "Infusion : 2 à 4 g (1 à 2 c. à soupe) pour 150 ml d'eau bouillante, 10 min, 3 fois par jour. Bien boire en plus.",
    precautions: [
      "Ne pas utiliser pour éliminer des œdèmes dus au cœur ou aux reins.",
      "Pas plus de 2 à 4 semaines d'affilée ; pas chez l'enfant de moins de 12 ans ; grossesse et allaitement déconseillés."
    ],
    confusions: "DANGER : la prêle des marais (Equisetum palustre), toxique, lui ressemble. Chez la prêle des champs, le premier segment de chaque rameau est plus long que la gaine de la tige. Ne cueillir qu'en terrain sec.",
    sechage: "Sécher en bouquets à l'ombre."
  },
  {
    id: "guimauve",
    nom: "Guimauve officinale",
    latin: "Althaea officinalis",
    famille: "Malvacées",
    autresNoms: ["Mauve blanche"],
    description: "Grande plante vivace des lieux humides, aux feuilles douces et veloutées et aux fleurs rose très pâle.",
    parties: [
      { partie: "Racine", mois: [10, 11], conseil: "Arracher les plantes de 2 ans à l'automne ; peler et couper la racine." },
      { partie: "Feuilles", mois: [6, 7, 8], conseil: "Cueillir avant ou pendant la floraison." }
    ],
    proprietes: ["respiration", "gorge", "digestion"],
    usages: [
      "Toux sèche et irritation de la bouche et de la gorge (adoucissant) — usage traditionnel (EMA).",
      "Racine : petites irritations de l'estomac."
    ],
    preparation: "Racine : macération à froid de 2 à 5 g dans 150 ml d'eau pendant 30 min à 2 h, en remuant, puis filtrer. 3 fois par jour.",
    precautions: [
      "Peut ralentir l'absorption des médicaments : les prendre au moins 30 min à 1 h avant ou après.",
      "Consulter si la toux dure plus d'une semaine."
    ],
    confusions: null,
    sechage: "Racine : morceaux à sécher à 40 °C maximum. Feuilles : à plat, à l'ombre."
  },
  {
    id: "bouillon-blanc",
    nom: "Bouillon-blanc",
    latin: "Verbascum thapsus",
    famille: "Scrofulariacées",
    autresNoms: ["Molène", "Oreille de bœuf"],
    description: "Grande plante bisannuelle des friches, couverte d'un épais duvet laineux, avec une longue hampe de fleurs jaunes.",
    parties: [{ partie: "Fleurs (corolles)", mois: [7, 8], conseil: "Cueillir chaque matin les fleurs ouvertes du jour, par temps sec." }],
    proprietes: ["respiration", "gorge"],
    usages: [
      "Toux et irritation de la gorge accompagnant un rhume (adoucissant) — usage traditionnel (EMA)."
    ],
    preparation: "Infusion : 1,5 à 2 g (1 c. à soupe) pour 150 ml d'eau bouillante, 10 min, 3 à 4 fois par jour. Filtrer à travers un linge ou un filtre à café pour retenir les petits poils irritants.",
    precautions: [
      "Toujours filtrer finement.",
      "Consulter si la toux dure plus d'une semaine."
    ],
    confusions: null,
    sechage: "Sécher très vite, en couche fine, au sec. Conserver en bocal hermétique : les fleurs noircissent à l'humidité."
  },
  {
    id: "mauve",
    nom: "Mauve sylvestre",
    latin: "Malva sylvestris",
    famille: "Malvacées",
    autresNoms: ["Grande mauve"],
    description: "Plante vivace des talus et bords de chemins, aux feuilles rondes lobées et aux fleurs roses striées de veines violettes.",
    parties: [
      { partie: "Fleurs", mois: [6, 7, 8, 9], conseil: "Cueillir les fleurs juste ouvertes." },
      { partie: "Feuilles", mois: [5, 6, 7, 8], conseil: "Cueillir des feuilles saines, sans taches de rouille." }
    ],
    proprietes: ["respiration", "gorge", "digestion"],
    usages: [
      "Toux sèche et irritation de la bouche et de la gorge (adoucissant) — usage traditionnel (EMA).",
      "Feuille : petites irritations digestives."
    ],
    preparation: "Infusion : 1,5 à 2 g (1 c. à soupe) pour 150 ml d'eau bouillante, 10 min, 2 à 3 fois par jour.",
    precautions: [
      "Peut ralentir l'absorption des médicaments : espacer d'au moins 30 min à 1 h.",
      "Consulter si la toux dure plus d'une semaine."
    ],
    confusions: null,
    sechage: "Sécher à l'ombre, en couche fine. Les fleurs deviennent bleues en séchant, c'est normal."
  },
  {
    id: "cassis",
    nom: "Cassis",
    latin: "Ribes nigrum",
    famille: "Grossulariacées",
    autresNoms: ["Groseillier noir"],
    description: "Arbuste des jardins dont les feuilles, froissées, dégagent une odeur forte et caractéristique ; baies noires en grappes.",
    parties: [{ partie: "Feuilles", mois: [6, 7, 8], conseil: "Cueillir des feuilles saines après la récolte des fruits." }],
    proprietes: ["articulations", "urinaire"],
    usages: [
      "Douleurs articulaires mineures — usage traditionnel (EMA).",
      "Favorise l'élimination urinaire, en complément pour les petits troubles urinaires."
    ],
    preparation: "Infusion : 2 à 4 g (1 à 2 c. à soupe) pour 150 ml d'eau bouillante, 10 min, 2 à 3 fois par jour.",
    precautions: [
      "Ne pas utiliser pour éliminer des œdèmes dus au cœur ou aux reins.",
      "Pas chez l'enfant de moins de 12 ans ; grossesse et allaitement déconseillés."
    ],
    confusions: null,
    sechage: "Sécher à plat, à l'ombre."
  }
];

// Parties autorisées à la vente hors pharmacie (décret n° 2008-841, art. D4211-11 CSP)
// pour les fiches ci-dessus. Les plantes absentes de cette table sont réservées aux pharmacies.
window.VENTE_LIBRE = {
  thym: "feuille, sommité fleurie (Thymus vulgaris et T. zygis)",
  camomille: "capitule",
  melisse: "feuille, sommité fleurie",
  menthe: "feuille, sommité fleurie",
  ortie: "partie aérienne (grande ortie et ortie brûlante) — la racine reste en pharmacie",
  sureau: "fleur, fruit",
  aubepine: "fruit — les sommités fleuries restent en pharmacie",
  tilleul: "inflorescence, aubier",
  lavande: "fleur, sommité fleurie",
  romarin: "feuille, sommité fleurie",
  sauge: "feuille",
  pissenlit: "feuille, partie aérienne — la racine reste en pharmacie",
  achillee: "sommité fleurie",
  "reine-des-pres": "fleur, sommité fleurie",
  fenouil: "fruit (fenouil amer et fenouil doux)",
  guimauve: "feuille, fleur, racine",
  "bouillon-blanc": "corolle mondée",
  mauve: "feuille, fleur",
  cassis: "feuille, fruit"
};
