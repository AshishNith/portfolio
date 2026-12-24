import { personal } from "@/data/personal";

const Footer = () => (
  <footer className="relative z-10 bg-background">
    <div className="wrap flex flex-col gap-6 border-t border-border py-8 text-[15px] md:flex-row md:items-center md:justify-between">
      <p className="text-muted-foreground">
        © {new Date().getFullYear()} {personal.name}, {personal.location}
      </p>
      <ul className="flex flex-wrap gap-x-7 gap-y-3">
        {personal.social.map((s) => (
          <li key={s.label}>
            <a href={s.url} target="_blank" rel="noopener noreferrer" className="sweep py-1 font-medium">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </footer>
);

export default Footer;
