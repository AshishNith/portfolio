import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link, useLocation } from "react-router-dom";
import { personal } from "@/data/personal";
import { lockScroll } from "@/lib/motion";
import ThemeToggle from "./ThemeToggle";

const items = [
  { label: "Journey", to: "/#journey", pages: [] },
  { label: "Company", to: "/#company", pages: ["/business", "/services"] },
  { label: "Work", to: "/#work", pages: ["/projects"] },
  { label: "Off duty", to: "/#off-duty", pages: ["/beyond"] },
  { label: "Contact", to: "/contact", pages: ["/contact"] },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [here, setHere] = useState("");
  const line = useRef<HTMLDivElement>(null);
  const { pathname, hash } = useLocation();

  useEffect(() => setOpen(false), [pathname, hash]);

  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    // The menu does not exist on wide screens, so it must not stay open there.
    const wide = window.matchMedia("(min-width: 768px)");
    const shut = () => wide.matches && setOpen(false);
    lockScroll(true);
    window.addEventListener("keydown", close);
    wide.addEventListener("change", shut);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", close);
      wide.removeEventListener("change", shut);
    };
  }, [open]);

  // Where you are, and how far through the page.
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      // The page can go away between a scroll and the frame that answers it.
      if (!line.current) return;
      const room = document.documentElement.scrollHeight - window.innerHeight;
      line.current.style.transform = `scaleX(${room > 0 ? Math.min(1, window.scrollY / room) : 0})`;
      if (pathname !== "/") {
        setHere(items.find((i) => i.pages.some((p) => pathname.startsWith(p)))?.label ?? "");
        return;
      }
      let found = "";
      for (const i of items) {
        const el = document.getElementById(i.to.split(/[#/]+/).pop()!);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.45) found = i.label;
      }
      setHere(found);
    };
    const wake = () => {
      raf ||= requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [pathname]);

  return (
    <header
      style={open ? ({ "--bar": "hsl(var(--background))", "--bar-ink": "hsl(var(--foreground))" } as CSSProperties) : undefined}
      className="fixed inset-x-0 top-0 z-50 bg-[var(--bar,hsl(var(--background)))] text-[var(--bar-ink,hsl(var(--foreground)))] transition-colors duration-700"
    >
      <div className="wrap relative z-10 flex h-16 items-center justify-between gap-6">
        <Link to="/" className="py-1 text-[17px] font-bold tracking-tight [font-stretch:112%]">
          {personal.name}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-3 md:flex lg:gap-5">
          {items.map((i) => (
            <Link key={i.to} to={i.to} data-text={i.label} aria-current={here === i.label ? "true" : undefined} className="nav-link py-2">
              <span>{i.label}</span>
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1 md:gap-2">
          <ThemeToggle />
          <a
            href={personal.booking}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn hidden !min-h-10 !bg-[var(--bar-ink,hsl(var(--foreground)))] !px-4 !text-[15px] !text-[var(--bar,hsl(var(--background)))] transition-[opacity,visibility,background-color,color] before:hidden md:inline-flex ${
              pathname === "/" && !here ? "invisible opacity-0" : ""
            }`}
          >
            Book a call
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="h-11 min-w-[4.2rem] px-2 text-right text-[15px] font-semibold md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <div ref={line} aria-hidden className="absolute inset-x-0 bottom-0 z-10 h-[2px] origin-left bg-current" />
      <nav
        id="mobile-menu"
        aria-label="Menu"
        data-open={open}
        className="menu fixed inset-0 flex flex-col justify-between overflow-y-auto bg-background px-5 pb-8 pt-24 text-foreground md:hidden"
      >
        <ul>
          {items.map((i, n) => (
            <li key={i.to} style={{ "--i": n } as CSSProperties}>
              <Link
                to={i.to}
                onClick={() => setOpen(false)}
                aria-current={here === i.label ? "true" : undefined}
                className="block py-1.5 text-[2.7rem] font-[540] leading-[1.12] tracking-[-0.045em] [font-stretch:90%] aria-[current]:[font-stretch:122%]"
              >
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-3">
          <a href={personal.booking} target="_blank" rel="noopener noreferrer" className="btn">
            Book a call
          </a>
          <a href={personal.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
            Message on WhatsApp
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
