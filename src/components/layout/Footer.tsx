type FooterProps = {
  tagline: string;
  backToTop: string;
};

export default function Footer({ tagline, backToTop }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-paper py-7">
      <div className="v2-container grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 md:grid-cols-[minmax(0,1fr)_auto_auto] md:gap-x-6">
        <p className="font-semibold text-deep-blue">Guillaume Legros</p>
        <p className="col-start-2 row-start-1 text-sm whitespace-nowrap text-muted md:row-span-2 md:self-center">
          © {year}
        </p>
        <p className="col-span-2 text-sm text-muted md:col-span-1">{tagline}</p>
        <div className="col-start-3 row-span-2 row-start-1 hidden self-center md:block">
          <a href="#top" className="v2-button v2-button-outline">{backToTop}</a>
        </div>
      </div>
    </footer>
  );
}
