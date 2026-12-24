import { Link } from "react-router-dom";
import { personal } from "@/data/personal";
import { services } from "@/data/services";
import { Reveal } from "@/lib/motion";

const Company = () => (
  <section id="company" className="relative z-10 pt-[16svh]">
    <div className="wrap">
      <div className="grid gap-x-12 gap-y-6 md:min-h-[72svh] md:grid-cols-12 md:items-center">
        <div className="order-2 md:order-1 md:col-span-7">
          <Reveal as="h2" stretch className="display">
            People are too valuable to spend on copy-paste.
          </Reveal>
          <Reveal className="lede mt-8 max-w-[50ch] text-muted-foreground">
            So GoRan AI builds agents that work inside the tools a business already uses. They answer, follow up and keep the
            records straight. Your team gets its day back.
          </Reveal>
          <a href={personal.company.url} target="_blank" rel="noopener noreferrer" className="sweep mt-8 inline-block py-1 text-lg font-semibold">
            Visit goran.in
          </a>
        </div>
        <div data-sand="mark" data-sand-align="0.5,0.5" className="order-1 h-[40svh] md:order-2 md:col-span-5 md:h-[60svh]" />
      </div>
      <ul className="mt-[12svh] border-t border-border">
        {services.map((s) => (
          <li key={s.id} className="border-b border-border">
            <Link
              to={`/services/${s.id}`}
              className="row-link relative grid gap-x-12 gap-y-3 py-7 md:grid-cols-12 md:items-center md:py-9"
            >
              <h3 className="row-name md:col-span-8">{s.title}</h3>
              <p className="max-w-[40ch] text-[17px] leading-relaxed text-muted-foreground md:col-span-4">{s.shortDescription}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Company;
