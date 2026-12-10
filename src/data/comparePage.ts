/**
 * Page « Unboared ou une alternative ? » (/fr/comparatif), en français seulement :
 * les outils comparés sont tous français.
 *
 * Publicité comparative (Code de la consommation, L122-1 et suivants) : ne comparer
 * que des caractéristiques vérifiables, relevées sur les sites publics des éditeurs,
 * avec la date du relevé et les liens. Quand une information n'est pas sur leur site,
 * écrire « Non indiqué », jamais « Non ». À relever de nouveau à chaque changement
 * de prix connu, et au moins tous les 3 mois (prochain : début mars 2027).
 */

export const COMPARE_SLUG = "comparatif";
export const COMPARE_CHECKED_ON = "10 décembre 2026";

/** yes = oui, no = non, info = fait neutre (prix…), unknown = non indiqué sur leur site. */
export type CellKind = "yes" | "no" | "info" | "unknown";
export type Cell = { kind: CellKind; text: string };

export const COMPETITORS = [
  { key: "unboared", name: "Unboared", sources: [] },
  {
    key: "interacto",
    name: "Interacto",
    sources: ["https://interacto.fun/tarifs", "https://interacto.fun/jeux", "https://interacto.fun/cgv"],
  },
  {
    key: "animtonbar",
    name: "AnimTonBar",
    sources: ["https://animtonbar.fr/tarifs", "https://animtonbar.fr/jeux", "https://animtonbar.fr/cgv"],
  },
  { key: "vibzz", name: "Vibzz", sources: ["https://vibzz.app/bars/"] },
] as const;

export type CompetitorKey = (typeof COMPETITORS)[number]["key"];

const UNKNOWN: Cell = { kind: "unknown", text: "Non indiqué" };

export const COMPARE_ROWS: { label: string; cells: Record<CompetitorKey, Cell> }[] = [
  {
    label: "Prix par mois",
    cells: {
      unboared: { kind: "info", text: "49 € TTC (40,83 € HT) · Pro 69 € TTC" },
      interacto: { kind: "info", text: "39 € · Premium 69 € (TVA non applicable)" },
      animtonbar: { kind: "info", text: "29 € · Ultra 39 € (TVA non applicable)" },
      vibzz: { kind: "info", text: "Gratuit jusqu'à 20 joueurs · Premium 49 € TTC" },
    },
  },
  {
    label: "À l'année",
    cells: {
      unboared: { kind: "info", text: "490 € (12 mois pour le prix de 10)" },
      interacto: { kind: "info", text: "−20 %" },
      animtonbar: { kind: "info", text: "−20 % (23 € ou 31 € par mois)" },
      vibzz: UNKNOWN,
    },
  },
  {
    label: "Payer une seule soirée",
    cells: {
      unboared: { kind: "no", text: "Non : abonnement mensuel résiliable à tout moment" },
      interacto: { kind: "yes", text: "Jetons (1 jeton = 1 partie) : de 3 € à 1,50 € la partie, 3 offerts" },
      animtonbar: { kind: "no", text: "Non : abonnement mensuel résiliable en 1 clic" },
      vibzz: { kind: "yes", text: "Pass 24 h : 10 € TTC" },
    },
  },
  {
    label: "Essai gratuit",
    cells: {
      unboared: { kind: "yes", text: "14 jours, en Standard ou en Pro au choix (carte demandée, rien débité avant la fin)" },
      interacto: { kind: "yes", text: "14 jours en Premium (carte demandée)" },
      animtonbar: { kind: "yes", text: "7 jours en Ultra (carte demandée)" },
      vibzz: { kind: "yes", text: "Compte gratuit sans carte + 1 pass 24 h offert" },
    },
  },
  {
    label: "Blind test",
    cells: {
      unboared: {
        kind: "yes",
        text: "Des millions d'extraits, 30+ playlists prêtes, playlists créées par IA en une phrase ; réponse en 4 choix, au clavier ou à la voix",
      },
      interacto: { kind: "yes", text: "Catalogue de millions de titres, playlists par genre et par époque ; vos propres playlists en Premium" },
      animtonbar: { kind: "yes", text: "Playlists 100 % personnalisées (source musicale non indiquée)" },
      vibzz: { kind: "yes", text: "Des millions de titres, des dizaines de playlists, vos propres playlists ; propositions de réponses automatiques" },
    },
  },
  {
    label: "Bingo musical",
    cells: {
      unboared: { kind: "yes", text: "Oui" },
      interacto: { kind: "yes", text: "Oui" },
      animtonbar: UNKNOWN,
      vibzz: UNKNOWN,
    },
  },
  {
    label: "Quiz créé par IA",
    cells: {
      unboared: { kind: "yes", text: "Oui, dès 49 € : un thème en une phrase, modifiable question par question" },
      interacto: { kind: "yes", text: "Contenu IA en Premium" },
      animtonbar: { kind: "info", text: "Quiz personnalisés (5 en Pro, 20 en Ultra), IA non indiquée" },
      vibzz: UNKNOWN,
    },
  },
  {
    label: "Autres jeux",
    cells: {
      unboared: { kind: "yes", text: "P'tit Bac, GeoLoc, Draw Guessr, Estim et des jeux d'action (course, foot, Bomber Kitten…)" },
      interacto: { kind: "yes", text: "12 jeux : quiz, GéoQuiz, duel, mini-jeux…" },
      animtonbar: { kind: "yes", text: "16 jeux : carte, dessin, tir, jeux de saison…" },
      vibzz: { kind: "no", text: "Seul le blind test est présenté" },
    },
  },
  {
    label: "Jeux enchaînés automatiquement",
    cells: {
      unboared: { kind: "no", text: "Non : vous choisissez chaque jeu, depuis l'ordinateur ou votre téléphone" },
      interacto: { kind: "yes", text: "Oui" },
      animtonbar: { kind: "yes", text: "Oui, la salle vote le jeu suivant" },
      vibzz: UNKNOWN,
    },
  },
  {
    label: "Classement de toute la soirée",
    cells: {
      unboared: { kind: "no", text: "Non : un classement par partie" },
      interacto: { kind: "yes", text: "Oui, podium final" },
      animtonbar: { kind: "yes", text: "Oui, champion de la soirée" },
      vibzz: UNKNOWN,
    },
  },
  {
    label: "Lots gérés dans l'outil",
    cells: {
      unboared: { kind: "no", text: "Non : vous remettez vos lots vous-même" },
      interacto: { kind: "yes", text: "Oui, QR code validé au comptoir" },
      animtonbar: { kind: "yes", text: "Oui, par QR code" },
      vibzz: UNKNOWN,
    },
  },
  {
    label: "Logo et couleurs du bar",
    cells: {
      unboared: { kind: "yes", text: "Formule Pro (69 €), avec le mode double écran" },
      interacto: { kind: "yes", text: "Premium (69 €)" },
      animtonbar: { kind: "yes", text: "Ultra (39 €)" },
      vibzz: { kind: "yes", text: "Pass 24 h ou Premium (marque blanche)" },
    },
  },
  {
    label: "Emails des joueurs (avec leur accord)",
    cells: {
      unboared: { kind: "yes", text: "Oui, dès 49 €" },
      interacto: { kind: "yes", text: "Oui en Premium, via la fidélité (e-mail donné par le joueur)" },
      animtonbar: { kind: "yes", text: "Ultra" },
      vibzz: UNKNOWN,
    },
  },
  {
    label: "Nombre de joueurs",
    cells: {
      unboared: { kind: "yes", text: "Pas de limite fixée au blind test et au quiz ; record : 447 joueurs dans une partie" },
      interacto: { kind: "yes", text: "Illimité annoncé (test à 700)" },
      animtonbar: { kind: "yes", text: "Illimité annoncé" },
      vibzz: { kind: "yes", text: "Jusqu'à 1 000 (plus sur devis)" },
    },
  },
];

export const COMPARE_CONTENT = {
  metaTitle: "Unboared, Interacto, AnimTonBar ou Vibzz ? Le comparatif | Unboared",
  metaDescription:
    "Jeux pour bar sur la TV : Unboared comparé à Interacto, AnimTonBar et Vibzz. Prix, blind test, quiz IA, jeux, essai gratuit. Relevé le 10 décembre 2026, y compris ce que nous ne faisons pas.",
  kicker: "Comparatif",
  title: "Unboared ou une alternative ?",
  lead: "Plusieurs outils font jouer un bar sur la TV avec les téléphones des clients. Voici ce que chacun propose vraiment, prix compris, y compris ce que nous ne faisons pas. À vous de choisir.",
  cta: "Lancer mes 14 jours gratuits",
  trust: "Sans engagement · aucun débit avant la fin de l'essai",
  tableTitle: "Côte à côte",
  tableNote: `Relevé le ${COMPARE_CHECKED_ON} sur le site public de chaque éditeur. Interacto et AnimTonBar indiquent « TVA non applicable » : leur prix est le prix final ; pour un bar qui récupère la TVA, Unboared revient à 40,83 € HT par mois. « Non indiqué » : l'information n'est pas sur leur site, ce qui ne veut pas dire que la fonction n'existe pas. Les offres changent : si une ligne n'est plus exacte, écrivez-nous à contact@unboared.com, nous la corrigeons sous 48 h.`,
  chooseUs: {
    title: "Choisissez Unboared si…",
    bullets: [
      "le blind test est votre soirée phare : des millions d'extraits, plus de 30 playlists prêtes, des playlists sur mesure créées par IA, et trois façons de répondre (4 choix, clavier ou voix) ;",
      "vous voulez varier d'une semaine à l'autre : blind test, bingo musical, quiz, P'tit Bac, GeoLoc, dessin et jeux d'action, tous dans l'abonnement ;",
      "vous voulez un quiz sur n'importe quel thème (votre ville, votre équipe, l'anniversaire du bar) écrit en une phrase ;",
      "vous recevez de grandes salles : une de nos parties a réuni 447 joueurs ;",
      "vous animez vous-même, depuis votre téléphone derrière le bar, ou vous faites venir un animateur ou un DJ.",
    ],
  },
  chooseOther: {
    title: "Un autre outil vous ira peut-être mieux si…",
    bullets: [
      "vous voulez une soirée programmée à l'avance qui enchaîne les jeux toute seule, avec un classement cumulé et des lots à valider au comptoir : Interacto et AnimTonBar le font, pas nous ;",
      "vous cherchez d'abord l'abonnement le moins cher des quatre : AnimTonBar démarre à 29 € par mois ;",
      "vous ne faites que du blind test, pour une seule soirée ou pour moins de 20 joueurs : Vibzz est gratuit jusqu'à 20 joueurs, ou 10 € TTC les 24 heures.",
    ],
  },
  changes: {
    title: "Ce qui a changé chez nous cet automne",
    body: "Certains comparatifs publiés avant octobre 2026 décrivent une version d'Unboared qui n'existe plus. Ce qui est en ligne aujourd'hui :",
    bullets: [
      "les joueurs restent connectés d'un jeu à l'autre : plus besoin de rescanner le QR code quand vous changez de jeu (tant que l'écran ne reste pas plus de 15 minutes sur le menu) ;",
      "au blind test, la pause coupe aussi la musique, pour commenter une réponse ou remettre un lot, et le temps de réponse se règle de 10 à 30 secondes ;",
      "le volume des extraits est égalisé d'un morceau à l'autre ;",
      "réponse à la voix, en plus des 4 choix et du clavier ;",
      "bingo musical, formule Pro avec votre logo et mode double écran, et la possibilité de retirer un joueur de la partie.",
    ],
  },
  faqTitle: "Vos questions",
  faq: [
    {
      q: "Pourquoi Unboared coûte-t-il plus cher que certains outils ?",
      a: "Les 49 € comprennent tout le catalogue (blind test, bingo musical, quiz, P'tit Bac, GeoLoc, dessin, jeux d'action), les playlists et les quiz créés par IA, et la collecte d'emails de vos joueurs, sans option à ajouter pour ces fonctions ; seuls le logo et les couleurs de votre bar demandent la formule Pro. Les 14 jours d'essai permettent de vérifier sur une vraie soirée si ça vaut le prix pour votre bar.",
    },
    {
      q: "Peut-on payer une seule soirée ?",
      a: "Non. L'abonnement mensuel est sans engagement et se résilie à tout moment depuis votre compte, et les 14 premiers jours sont gratuits. Interacto (jetons) et Vibzz (pass 24 h) proposent un paiement à l'usage.",
    },
    {
      q: "Faut-il rescanner le QR code à chaque jeu ?",
      a: "Non. Les joueurs scannent une fois en début de soirée et restent connectés quand vous passez d'un jeu à l'autre, tant que l'écran ne reste pas plus de 15 minutes sur le menu.",
    },
    {
      q: "Peut-on enchaîner plusieurs jeux dans la soirée ?",
      a: "Oui : vous passez d'un jeu à l'autre en un clic, depuis l'ordinateur ou votre téléphone, sans que les joueurs aient à se reconnecter. Unboared ne lance pas encore une suite de jeux tout seul, et le classement se fait partie par partie.",
    },
    {
      q: "De quel matériel ai-je besoin ?",
      a: "Une TV ou un vidéoprojecteur, un ordinateur relié en HDMI avec un navigateur internet, et une connexion internet. Les joueurs utilisent leur propre téléphone, sans application.",
    },
    {
      q: "Combien ça coûte ?",
      a: "49 € TTC par mois, sans engagement, ou 490 € par an (2 mois offerts). Les 14 premiers jours sont gratuits : une carte est demandée pour démarrer, rien n'est débité avant la fin de l'essai. Formule Pro à 69 € par mois ou 690 € par an : la même chose, avec votre logo et vos couleurs sur la TV et les téléphones des joueurs, et le double écran pour piloter la soirée à part.",
    },
  ],
} as const;
