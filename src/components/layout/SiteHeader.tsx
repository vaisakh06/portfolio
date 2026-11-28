import { NavLink } from "react-router-dom";

const navigation = [
  { label: "Home", to: "/" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-paper-ink/10 px-5 py-4 sm:px-8 lg:px-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <NavLink
          to="/"
          className="w-fit font-display text-2xl font-bold uppercase leading-none tracking-[0.06em] text-paper-ink"
        >
          VAISAKH
        </NavLink>

        <nav aria-label="Primary navigation">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {navigation.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] transition-colors ${
                      isActive
                        ? "text-paper-ink underline decoration-accent decoration-2 underline-offset-4"
                        : "text-paper-ink/80 hover:text-paper-ink"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
