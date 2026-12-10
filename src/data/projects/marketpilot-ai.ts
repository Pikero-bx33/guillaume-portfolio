import { existsSync } from "node:fs";
import { join } from "node:path";

import type { Locale } from "@/types/locale";
import type { ProjectDetails, ProjectImage } from "@/types/projectDetails";

const slug = "marketpilot-ai";
const screenshotFolder = "/images/projects/marketpilot-ai";
const liveUrl = "https://marketpilot-ai-alpha-gilt.vercel.app";

const screenshots = {
  market: `${screenshotFolder}/market-comparison.png`,
  mobile: `${screenshotFolder}/mobile.png`,
  report: `${screenshotFolder}/merchant-report.png`,
  saved: `${screenshotFolder}/saved-reports.png`,
} as const;

function availableScreenshots(images: ProjectImage[]) {
  return images.filter(({ src }) => existsSync(join(process.cwd(), "public", src)));
}

export const marketPilotAiProject: Record<Locale, ProjectDetails> = {
  en: {
    slug,
    title: "MarketPilot AI",
    subtitle:
      "An AI-assisted B2B sales prospecting app for finding target markets and qualifying merchants for a dropshipping offer.",
    role: "Solo developer",
    duration: "2026",
    status: "Deployed alpha",
    overview: [
      "MarketPilot AI brings market signals, marketplace listings and company records into one workflow. Sales teams can trace a recommendation back to its sources and see what they still need to confirm in a discovery call.",
    ],
    objectives: [
      "Help B2B sales teams identify promising markets for a product category, find merchants serving those markets and qualify their fit for a dropshipping offer.",
      "I drew on my marketplace experience and my work acquiring merchants in France and Europe for Octopia’s dropshipping business. I built the workflow around deciding where to look, which merchants to approach and what to verify before reaching out.",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Better Auth",
      "MongoDB",
      "API OpenAI",
      "Vercel",
      "Notion",
    ],
    keyFeatures: [
      "Market comparison evaluates up to three countries for one product category and distinguishes evidence of buyer demand from signs of seller activity.",
      "Prospect discovery shortlists merchants with cited evidence of catalogue fit and service in the selected country, then pre-fills the merchant research form.",
      "Merchant reports link findings to sources such as storefronts and company registers. They mark gaps such as turnover or integration capacity as unknown.",
      "After signing in, choose Try the demo for a guided walkthrough with France, video games and saved evidence for Jeux Video Du Net. It includes a fictional contact and editable outreach drafts. Live searches require OpenAI to be configured on the server.",
      "Saved reports reopen the original findings and citations. Demo saves stay in the current browser for that account. The app stores saved live reports privately in MongoDB when live research is enabled.",
    ],
    architecture: [
      "The Next.js interface connects market comparison, prospect discovery and merchant research. The server validates the Better Auth session before opening private pages or processing research and report requests.",
      "The research routes validate the inputs, call the OpenAI Responses API with web search and check structured findings against the returned source URLs. The guided demo uses a fixed evidence set.",
      "MongoDB stores Better Auth accounts and sessions. Saving a live report writes a snapshot with the signed-in user’s ID, research date and citations so it can be reopened without repeating the search.",
      "A weekly Vercel Cron job is configured to sync signup profiles from MongoDB to a private Notion database, matching records by user ID.",
    ],
    challenges: [
      "Incomplete evidence led early comparisons to mistake listings for demand and brands for sellers. Merchant records also left gaps such as selling history and integration capacity.",
      "Early saved reports had no owner. Restoring access after adding accounts meant protecting every list, read, save and delete operation, including duplicate saves.",
    ],
    lessons: [
      "I learned to define what each source can prove before using it to qualify a market or merchant. I separated seller activity from buyer demand, kept unsupported fields marked unknown and made weak evidence a reason to defer a recommendation.",
      "I learned to enforce ownership where the data is read or written. I tied each new report to the user ID from the server session, scoped deduplication to that account and kept older reports without an owner inaccessible.",
    ],
    nextSteps: [
      "Configure a verified transactional email sender, enable email verification and password recovery, and test delivery and expired links on Vercel Preview before enabling the flows in production.",
      "Measure which market and merchant searches lead to a saved report. Link search, report and save events with a short-lived identifier and compare completion rates by market and category without collecting merchant names or raw queries.",
    ],
    gallery: availableScreenshots([
      {
        src: screenshots.market,
        alt: "Form for selecting a product category and up to three countries.",
        caption: "Compare markets to decide where to look for prospects first.",
      },
      {
        src: screenshots.mobile,
        alt: "Expanded mobile menu above the merchant research form.",
        caption: "Start a search and access your reports on your phone.",
      },
      {
        src: screenshots.report,
        alt: "Merchant qualification report showing catalogue fit, unknown criteria and source links",
        caption: "Reviewing the evidence before qualifying a merchant.",
      },
      {
        src: screenshots.saved,
        alt: "List of saved reports for Cdiscount and Tefal.",
        caption: "Reopen a saved report to pick up where you left off.",
        aspect: "portrait",
      },
    ]),
    liveUrl,
    demoLabel: "Try the demo",
    demoNote: "An account is required to try the app.",
  },
  fr: {
    slug,
    title: "MarketPilot AI",
    subtitle:
      "Une application de prospection B2B assistée par IA pour identifier des marchés cibles et qualifier des marchands pour une offre de dropshipping.",
    role: "Développeur solo",
    duration: "2026",
    status: "Version alpha déployée",
    overview: [
      "MarketPilot AI rassemble les données de marché, les offres publiées sur les marketplaces et les registres d’entreprises. Les équipes commerciales peuvent remonter aux sources d’une recommandation et repérer les points à valider lors d’un premier échange.",
    ],
    objectives: [
      "Aider les équipes commerciales B2B à repérer les marchés prometteurs pour une catégorie de produits, à y trouver des marchands et à évaluer leur compatibilité avec une offre de dropshipping.",
      "Je me suis appuyé sur mon expérience des marketplaces et sur mon travail d’acquisition de marchands en France et en Europe pour l’activité dropshipping d’Octopia. J’ai conçu le parcours pour aider à choisir les marchés à explorer, les marchands à contacter et les points à vérifier avant de les approcher.",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Better Auth",
      "MongoDB",
      "API OpenAI",
      "Vercel",
      "Notion",
    ],
    keyFeatures: [
      "La comparaison de marchés évalue jusqu’à trois pays pour une catégorie de produits et distingue les indices de demande des signes d’activité des vendeurs.",
      "La recherche de prospects sélectionne des marchands dont les sources attestent la compatibilité du catalogue et la présence commerciale dans le pays choisi, puis préremplit le formulaire de recherche.",
      "Les rapports marchands relient les constats à des sources comme les boutiques et les registres d’entreprises. Ils signalent les données inconnues, comme le chiffre d’affaires ou la capacité d’intégration.",
      "Après connexion, le bouton « Try the demo » dans l’application ouvre un parcours sur le marché français du jeu vidéo, à partir de sources déjà collectées sur Jeux Video Du Net. Il inclut un contact fictif et des messages de prospection modifiables. Les recherches en direct nécessitent une configuration OpenAI côté serveur.",
      "Les rapports enregistrés conservent les constats et les citations d’origine. Les sauvegardes de la démo restent dans le navigateur pour le compte connecté. L’application stocke les rapports privés dans MongoDB lorsque la recherche en direct est activée.",
    ],
    architecture: [
      "L’interface Next.js relie la comparaison de marchés, la recherche de prospects et l’analyse des marchands. Le serveur valide la session Better Auth avant de servir les pages privées ou de traiter les demandes de recherche et de rapports.",
      "Les routes de recherche valident les entrées, interrogent l’API Responses d’OpenAI avec la recherche web et vérifient que les constats structurés citent les URL renvoyées. La démo repose sur des sources préenregistrées.",
      "MongoDB stocke les comptes et les sessions Better Auth. L’enregistrement d’un rapport issu d’une recherche en direct conserve l’identifiant du compte connecté, la date et les citations pour permettre sa réouverture sans relancer la recherche.",
      "Une tâche hebdomadaire Vercel Cron est configurée pour synchroniser les profils d’inscription de MongoDB vers une base Notion privée à partir de l’identifiant du compte.",
    ],
    challenges: [
      "Avec des sources incomplètes, les premières comparaisons confondaient des annonces avec des preuves de demande et des marques avec des vendeurs. Les données sur les marchands laissaient aussi des zones d’ombre, comme l’ancienneté des ventes en ligne ou la capacité d’intégration.",
      "Les premiers rapports enregistrés n’avaient pas de propriétaire. Leur réouverture après l’ajout des comptes exigeait de protéger la liste, la consultation, l’enregistrement et la suppression, y compris les sauvegardes répétées.",
    ],
    lessons: [
      "J’ai appris à définir ce que chaque source permet d’établir avant de m’en servir pour qualifier un marché ou un marchand. J’ai distingué l’activité des vendeurs de la demande, indiqué les données inconnues et différé la recommandation lorsque les preuves étaient trop faibles.",
      "J’ai appris à vérifier la propriété des rapports au moment de lire ou d’écrire les données. J’ai associé chaque nouveau rapport à l’identifiant issu de la session côté serveur, limité la déduplication à ce compte et gardé les anciens rapports sans propriétaire inaccessibles.",
    ],
    nextSteps: [
      "Configurer un expéditeur d’e-mails transactionnels vérifié, activer la vérification d’adresse et la réinitialisation du mot de passe, puis tester la réception et les liens expirés sur Vercel Preview avant la mise en production.",
      "Mesurer quelles recherches de marchés et de marchands aboutissent à un rapport enregistré. Relier les événements de recherche, de consultation et de sauvegarde avec un identifiant temporaire et comparer les taux par marché et catégorie, sans collecter les noms de marchands ni les requêtes brutes.",
    ],
    gallery: availableScreenshots([
      {
        src: screenshots.market,
        alt: "Formulaire de sélection d’une catégorie de produits et de trois pays maximum.",
        caption: "Comparez les marchés pour décider où prospecter en priorité.",
      },
      {
        src: screenshots.mobile,
        alt: "Menu burge mobile ouvert au-dessus du formulaire de recherche de marchands.",
        caption: "Lancez une recherche et accédez à vos rapports depuis votre téléphone.",
      },
      {
        src: screenshots.report,
        alt: "Rapport de qualification avec compatibilité du catalogue, critères inconnus et liens vers les sources",
        caption: "Examen des sources avant de qualifier un marchand.",
      },
      {
        src: screenshots.saved,
        alt: "Liste des rapports enregistrés pour Cdiscount et Tefal.",
        caption: "Retrouvez vos analyses pour reprendre la qualification d’un prospect.",
        aspect: "portrait",
      },
    ]),
    liveUrl,
    demoLabel: "Découvrir la démo",
    demoNote: "Un compte est nécessaire pour essayer l’application.",
  },
};
