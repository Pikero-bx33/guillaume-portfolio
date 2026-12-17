import type { ReactNode } from "react";
import styles from "./detail.module.css";

type Tone = "paper" | "pale" | "dark";
type CardTone = "white" | "lavender" | "green" | "slate";

export function DetailBand({
  children,
  tone = "paper",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <section className={`${styles.band} ${styles[tone]} ${tone === "dark" ? "v2-dark" : ""} ${className}`}>
      <div className={styles.container}>{children}</div>
    </section>
  );
}

export function DetailHeading({ eyebrow, title }: { eyebrow?: string; title: string }) {
  return (
    <div className={styles.heading}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <h2>{title}</h2>
    </div>
  );
}

export function DetailFacts({ items }: { items: ReadonlyArray<readonly [string, string]> }) {
  return (
    <dl className={styles.facts}>
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function DetailCopy({ entries, bullets = false }: { entries: string[]; bullets?: boolean }) {
  return bullets ? (
    <ul className={styles.bullets}>
      {entries.map((entry) => <li key={entry}>{entry}</li>)}
    </ul>
  ) : (
    <div className={styles.copy}>
      {entries.map((entry) => <p key={entry}>{entry}</p>)}
    </div>
  );
}

export function DetailCard({
  title,
  entries,
  tone = "white",
  bullets = false,
}: {
  title?: string;
  entries: string[];
  tone?: CardTone;
  bullets?: boolean;
}) {
  return (
    <article className={`${styles.card} ${styles[tone]}`}>
      {title && <h3>{title}</h3>}
      <DetailCopy entries={entries} bullets={bullets} />
    </article>
  );
}
