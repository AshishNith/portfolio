import { Link, useParams } from "react-router-dom";
import Page from "@/components/Page";
import { RunPanel } from "@/components/Run";
import { personal } from "@/data/personal";
import { automations } from "@/data/projects";
import { services } from "@/data/services";
import { Reveal } from "@/lib/motion";
import NotFound from "./NotFound";

const ServiceDetail = () => {
  const { id } = useParams();
  const service = services.find((s) => s.id === id);
  if (!service) return <NotFound />;
  const example = automations.find((p) => p.id === service.example);

  return (
    <Page key={service.id}>
      <Reveal as="h1" className="display max-w-[14ch]">
        {service.title}
      </Reveal>
      <p className="lede mt-8 max-w-[58ch] text-muted-foreground">{service.fullDescription}</p>
      <a href={personal.booking} target="_blank" rel="noopener noreferrer" className="btn mt-10">
        Book a call
      </a>
      {example && (
        <section className="mt-20 md:mt-28">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
            <h2 className="title">What we built for {example.name}</h2>
            <Link to={`/projects/${example.id}`} className="sweep py-1 text-lg font-semibold">
              Read the project
            </Link>
          </div>
          <RunPanel project={example} />
        </section>
      )}
      <div className="mt-20 grid gap-x-12 gap-y-14 md:mt-28 md:grid-cols-3">
        {[
          { title: "What it can do", list: service.features },
          { title: "Where it helps", list: service.useCases },
          { title: "What you get", list: service.deliverables },
        ].map(({ title, list }) => (
          <section key={title}>
            <h2 className="text-2xl font-semibold tracking-[-0.03em]">{title}</h2>
            <ul className="mt-5">
              {list.map((x) => (
                <li key={x} className="border-t border-border py-3 text-[17px] leading-snug">
                  {x}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <nav aria-label="Other services" className="mt-20 flex flex-wrap gap-x-10 gap-y-4 border-t border-foreground pt-6 md:mt-28">
        {services
          .filter((s) => s.id !== service.id)
          .map((s) => (
            <Link key={s.id} to={`/services/${s.id}`} className="sweep py-1 text-xl font-semibold tracking-[-0.02em]">
              {s.title}
            </Link>
          ))}
      </nav>
    </Page>
  );
};

export default ServiceDetail;
