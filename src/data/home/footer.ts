import type { Locale } from "@/types/locale";

export const brandTagline = "Business meets code";

type FooterContent = {
  backToTop: string;
};

export const footerContent: Record<Locale, FooterContent> = {
  en: {
    backToTop: "Back to top",
  },

  fr: {
    backToTop: "Retour en haut",
  },
};