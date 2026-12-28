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
    status: "Deployed",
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
      "The application analyses a merchant's business profile and assesses how well it meets the defined qualification criteria. It relies on verifiable sources such as e-commerce websites, marketplaces and company registers, while highlighting information that still needs to be confirmed, such as annual revenue or technical integration capabilities.",
      "After signing in, choose Try the demo for a guided walkthrough with France, video games and saved evidence for Jeux Video Du Net. It includes a fictional contact and editable outreach drafts. Live searches require OpenAI to be configured on the server.",
      "Saved reports retain the analysis results along with links to the original sources. Demo reports are saved locally in the browser, while live research reports are stored in MongoDB and associated with the user's account.",
    ],
    architecture: [
      "Next.js structures the application around three core features: market comparison, prospect discovery and merchant analysis.",
      "Better Auth secures access to private areas and research features.",
      "OpenAI Responses API enables web research and generates structured analyses supported by links to verifiable sources. Demo mode relies on pre-recorded data.",
      "MongoDB manages user accounts, sessions and reports generated through live research. Each report retains the analysis results, consulted sources and creation date, allowing users to revisit it without running the research again.",
      "TypeScript and Zod improve the application’s reliability and maintainability: TypeScript checks type consistency during development, while Zod validates data at runtime, including inputs from forms and responses from the OpenAI API.",
      "Vercel Cron automates the weekly synchronisation of user profiles from MongoDB to a private Notion database.",
    ],
    challenges: [
      "Making research reliable. Assessing whether sellers’ offers are relevant to and compatible with my product catalogue, identifying the right sellers, and flagging information that remains unknown.",
      "Building a seamless workflow. The initial merchant report evolved into a complete journey, from market comparison to personalised outreach drafts, using verifiable sources and leaving decisions in the user’s hands.",
      "Protecting saved reports. Adding user accounts required restricting access to each report’s owner and making older reports without an owner inaccessible."
    ],
    lessons: [
      "The main learning outcome of this project was integrating artificial intelligence into a full-stack application through the OpenAI API. I learned how to structure prompts, leverage web search and generate structured responses to address real business needs.",
      "I also learned how to assess the reliability of sources, distinguish verified information from assumptions and handle missing data to produce more relevant business recommendations.",
      "This project allowed me to deepen my understanding of authentication, data security and user-specific report management.",
      "Finally, integrating external services such as Notion, combined with scheduled tasks using Vercel Cron, allowed me to explore workflow automation and the integration of multiple tools within a single application."
    ],
    nextSteps: [
      "Finalise transactional email management, including email address verification and password reset functionality.",
      "Integrate analytics and usage tracking tools to better understand user behaviour, identify the most frequently used features and improve the user experience.",
      "Enhance prospect qualification with a lead scoring system to prioritise business opportunities based on their potential and alignment with the defined qualification criteria.",
      "Develop an AI-powered feature to generate personalised outreach messages based on the information gathered about each merchant."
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
        aspect: "portrait",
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
      },
    ]),
    liveUrl,
    demoLabel: "Try the demo",
  },
  fr: {
    slug,
    title: "MarketPilot AI",
    subtitle:
      "Une application de prospection B2B assistée par IA pour identifier des marchés cibles et qualifier des marchands pour une offre de dropshipping.",
    role: "Développeur solo",
    duration: "2026",
    status: "Déployée",
    overview: [
      "MarketPilot AI rassemble les données de marché, les offres publiées sur les marketplaces et les registres d’entreprises. Les équipes commerciales peuvent récupérer les informations d'un lead et repérer les éléments à valider lors d’un premier échange.",
    ],
    objectives: [
      "Aider les équipes commerciales B2B à repérer les marchés prometteurs pour une catégorie de produits, à y trouver des marchands et à évaluer leur compatibilité avec une offre de dropshipping.",
      "Je me suis appuyé sur mon expérience des marketplaces et sur mon travail d’acquisition de marchands en France et en Europe pour l’activité dropshipping d’Octopia. J’ai conçu le parcours pour aider à choisir les marchés à explorer, les marchands à contacter et les éléments à vérifier avant de prendre contact.",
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
      "L'application analyse le profil commercial d'un marchand et évalue sa compatibilité avec les critères de qualification définis. Elle s'appuie sur des sources vérifiables, comme les sites e-commerce, les marketplaces et les registres d'entreprises, tout en identifiant les informations restant à confirmer, telles que le chiffre d'affaires ou les capacités d'intégration technique.",
      "Après connexion, le bouton « Try the demo » dans l’application ouvre un parcours sur le marché français du jeu vidéo, à partir de sources déjà collectées sur Jeux Video Du Net. Il inclut un contact fictif et des messages de prospection modifiables. Les recherches en direct nécessitent une configuration OpenAI côté serveur.",
      "Les rapports enregistrés conservent les résultats de l'analyse ainsi que les liens vers les sources consultées. Les rapports de démonstration sont sauvegardés localement dans le navigateur, tandis que les rapports issus de recherches en direct sont stockés dans MongoDB et associés au compte utilisateur.",
    ],
    architecture: [
      "Next.js structure l'application autour de trois fonctionnalités : la comparaison de marchés, la recherche de prospects et l'analyse des marchands.",
      "Better Auth sécurise l'accès aux espaces privés et aux fonctionnalités de recherche.",
      "OpenAI Responses API permet d'effectuer des recherches web et de générer des analyses structurées, accompagnées de liens vers des sources vérifiables. Le mode démonstration s'appuie sur des données préenregistrées.",
      "MongoDB centralise les comptes utilisateurs, les sessions et les rapports issus des recherches en direct. Chaque rapport conserve les résultats de l'analyse, les sources consultées et la date de création, permettant sa consultation ultérieure sans relancer la recherche.",
      "TypeScript et Zod renforcent la fiabilité et la maintenabilité de l’application : TypeScript vérifie la cohérence des types pendant le développement, tandis que Zod valide les données à l’exécution, notamment celles reçues des formulaires et de l’API OpenAI.",
      "Vercel Cron automatise chaque semaine la synchronisation des profils utilisateurs depuis MongoDB vers une base Notion privée.",
    ],
    challenges: [
      "Fiabiliser les recherches. S'assurer de la pertinence et compatibilité des offres des sellers avec mon catalogue produits, identifier les bons vendeurs et signaler les données qui restent inconnues.",
      "Construire un parcours continu. Le rapport marchand initial a évolué vers un parcours complet, de la comparaison des marchés à la préparation de messages personnalisés, en s’appuyant sur des sources vérifiables et en laissant les décisions à l’utilisateur.",
      "Protéger les rapports enregistrés. L’ajout des comptes a nécessité de limiter l’accès aux rapports à leur propriétaire et de rendre les anciens rapports sans propriétaire inaccessibles."
    ],
    lessons: [
      "Le principal apprentissage de ce projet a été l'intégration de l'intelligence artificielle dans une application full-stack via l'API d'OpenAI. J'ai appris à structurer les prompts, à exploiter la recherche web et à générer des réponses structurées pour répondre à des besoins métier concrets.",
      "J'ai également appris à évaluer la fiabilité des sources, à distinguer les informations vérifiées des hypothèses et à gérer les données manquantes afin de produire des recommandations commerciales plus pertinentes.",
      "Enfin, l'intégration de services externes comme Notion, associée à des tâches planifiées avec Vercel Cron, m'a permis d'explorer l'automatisation des processus et l'interconnexion de différents outils au sein d'une même application.",

    ],
    nextSteps: [
      "Finaliser la gestion des e-mails transactionnels, notamment la vérification des adresses e-mail et la réinitialisation des mots de passe.",
      "Intégrer des outils d'analyse d'audience et de suivi des usages afin de mieux comprendre le comportement des utilisateurs, d'identifier les fonctionnalités les plus utilisées et d'améliorer l'expérience utilisateur.",
      "Enrichir la qualification des prospects avec un système de scoring permettant de prioriser les opportunités commerciales selon leur potentiel et leur compatibilité avec les critères définis.",
      "Développer une fonctionnalité de génération de messages de prospection personnalisés par l'IA, à partir des informations recueillies sur chaque marchand."
    ],
    gallery: availableScreenshots([
      {
        src: screenshots.market,
        alt: "Formulaire de sélection d’une catégorie de produits et de trois pays maximum.",
        caption: "Comparez les marchés pour décider où prospecter en priorité.",
      },
      {
        src: screenshots.mobile,
        alt: "Menu burger mobile ouvert au-dessus du formulaire de recherche de marchands.",
        caption: "Lancez une recherche et accédez à vos rapports depuis votre téléphone.",
        aspect: "portrait",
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
      },
    ]),
    liveUrl,
    demoLabel: "Découvrir la démo",
  },
};
