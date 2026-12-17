export type Highlight = {
  label: string;
  value: string;
  logo?: { src: string; alt: string };
};

export type AboutContent = {
  eyebrow: string;
  title: string;
  highlights: Highlight[];
  paragraphs: string[];
};