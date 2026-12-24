import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { personal } from "@/data/personal";
import ThemeToggle from "./ThemeToggle";

const items = [
  { label: "Journey", to: "/#journey" },
  { label: "Company", to: "/#company" },
  { label: "Work", to: "/#work" },
  { label: "Off duty", to: "/#off-duty" },
  { label: "Contact", to: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => setOpen(false), [pathname, hash]);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[var(--bar,hsl(var(--background)))] text-[var(--bar-ink,hsl(var(--foreground)))] transition-colors duration-700">
      <div className="wrap relative z-10 flex h-16 items-center justify-between">
        <Link to="/" className="py-1 text-[17px] font-bold tracking-tight [font-stretch:112%]">
          {personal.name}
        </Link>
        <div className="flex items-center gap-1 md:gap-7">
          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            {items.map((i) => (
              <Link key={i.to} to={i.to} className="sweep py-1 text-[15px] font-medium">
                {i.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="h-11 px-2 text-[15px] font-semibold md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="fixed inset-0 flex flex-col justify-end gap-2 bg-background px-5 pb-10 text-foreground md:hidden"
        >
          {items.map((i) => (
            <Link
              key={i.to}
              to={i.to}
              onClick={() => setOpen(false)}
              className="py-1 text-4xl font-semibold tracking-tight [font-stretch:120%]"
            >
              {i.label}
            </Link>
          ))}
          <a href={personal.booking} target="_blank" rel="noopener noreferrer" className="btn mt-8 self-start">
            Book a call
          </a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
