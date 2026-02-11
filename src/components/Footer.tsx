import { personal } from "@/data/personal";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="text-sm font-medium">{personal.name}</p>
          <p className="text-xs text-muted-foreground mt-1">
            Building AI-first products.
          </p>
        </div>
        <div className="flex items-center gap-6">
          {Object.entries(personal.social).map(([name, url]) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-muted-foreground hover:text-foreground transition-colors duration-200 link-underline capitalize"
            >
              {name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
