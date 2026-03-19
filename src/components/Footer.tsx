import { personal } from "@/data/personal";
import { Link } from "react-router-dom";

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/#work" },
  { label: "Contact", href: "/contact" },
];

const Footer = () => {
  return (
    <footer className="border-t border-border py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <p className="text-lg font-semibold tracking-tight mb-2">
              {personal.name}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Building AI agents, automation systems, and SaaS products that replace manual work with intelligent workflows.
            </p>
            <div className="flex items-center gap-2 mt-4">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-medium text-muted-foreground">
                Available for projects
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              Navigate
            </p>
            <div className="flex flex-col gap-2.5">
              {navLinks.map((link) =>
                link.href.startsWith("/") && !link.href.startsWith("/#") ? (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                )
              )}
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              Connect
            </p>
            <div className="flex flex-col gap-2.5">
              {Object.entries(personal.social).map(([name, url]) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors capitalize"
                >
                  {name}
                </a>
              ))}
              <a
                href={`mailto:${personal.email}`}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {personal.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {personal.name}. Built with{" "}
            <span className="text-foreground">♦</span> and code.
          </p>
          <p className="text-xs text-muted-foreground">
            {personal.location}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
