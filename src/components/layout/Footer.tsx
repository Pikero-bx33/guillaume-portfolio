type FooterProps = {
  tagline: string;
  backToTop: string;
};

export default function Footer({
  tagline,
  backToTop,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-paper py-7">
      <div className="v2-container flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-semibold text-deep-blue">
            Guillaume Legros
          </p>

          <p className="mt-1 text-sm text-muted">
            {tagline}
          </p>
        </div>

        <div className="flex items-center gap-6">
          <p className="text-sm text-muted">
            © {year}
          </p>

          <a
            href="#top"
            className="v2-button v2-button-outline"
          >
            {backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}