import { Link } from "react-router-dom";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-paper-ink/10 px-5 py-6 sm:px-8 lg:px-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-paper-ink/80">
          &copy; {year} VAISAKH
        </p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {navigation.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-paper-ink/80 transition-colors hover:text-paper-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#top"
            className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-paper-ink/80 transition-colors hover:text-paper-ink"
          >
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
