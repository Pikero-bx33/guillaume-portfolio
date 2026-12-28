import type { Locale } from "@/types/locale";
import type { AboutContent } from "@/types/about";

const laCapsuleLogo = {
  src: "/images/companies/la-capsule.png",
  alt: "La Capsule",
};

export const aboutContent: Record<Locale, AboutContent> = {
  en: {
    eyebrow: "About me",
    title: "Business roots. Digital mindset. Tech skills.",
    highlights: [
      { label: "Experience", value: "15+ years" },
      { label: "Business", value: "Sales & Marketplaces" },
      { label: "Digital", value: "Marketing & E-commerce" },
      { label: "Tech", value: "Full-Stack JavaScript certified", logo: laCapsuleLogo },
    ],
    paragraphs: [
      "My career has grown across sales, digital marketing, e-commerce and marketplaces, giving me a broad understanding of how businesses acquire customers, sell online and grow.",
      /* "Acquiring and developing key accounts, selling marketplace solutions, and gaining hands-on experience in digital marketing through promotional campaigns, email marketing and search engine optimisation (SEO) have broadened my understanding of the customer journey.", */
      "Working closely with product and engineering teams made me increasingly curious about the technology behind digital products. That curiosity eventually led me to train in full-stack JavaScript development, adding hands-on technical skills to my business and digital marketing experience.",
    ],
  },

  fr: {
    eyebrow: "À propos",
    title: "Culture business. Marketing digital. Compétences tech.",
    highlights: [
      { label: "Expérience", value: "15+ ans" },
      { label: "Business", value: "Sales & Marketplaces" },
      { label: "Digital", value: "Marketing & E-commerce" },
      { label: "Tech", value: "Certifié Full-Stack JavaScript", logo: laCapsuleLogo },
    ],
    paragraphs: [
      "Mon parcours s'est construit entre commerce, marketing digital, e-commerce et marketplaces, avec une vision assez large des leviers permettant d'acquérir des clients, vendre en ligne et développer une activité.",
      /* "L'acquisition et le développement commercial de comptes clés, la vente de solutions marketplace tout comme mon expérience en marketing digital, à travers le pilotage de campagnes commerciales, d'emailing marketing ou l'optimisation du référencement naturel (SEO), m'a permis d'élargir ma compréhension du parcours client.", */
      "En travaillant au contact d'équipes produit et techniques, j'ai progressivement voulu comprendre ce qui se passait aussi sous le capot. Cette curiosité m'a conduit vers une formation Full-Stack JavaScript, ajoutant des compétences techniques concrètes à mon expérience business et marketing digital.",
    ],
  },
};