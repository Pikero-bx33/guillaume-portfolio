export default function Arrow({ badge = false }: { badge?: boolean }) {
  return (
    <span aria-hidden="true" className={badge ? "v2-card-arrow" : "v2-arrow"}>
      →
    </span>
  );
}
