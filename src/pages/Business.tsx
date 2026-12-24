import { Link } from "react-router-dom";
import Page from "@/components/Page";
import { personal } from "@/data/personal";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { Reveal } from "@/lib/motion";

const steps = [
  { title: "Audit", text: "We look at your enquiries, your follow-ups and the tools your team lives in." },
  { title: "Design", text: "You see the system on paper, and sign it off, before anything is built." },
  { title: "Build", text: "We build it around the way your business already works." },
  { title: "Launch", text: "It goes live next to your team, with every agent action logged." },
  { title: "Support", text: "We stay on after launch, and keep it working as you grow." },
];

const Business = () => (
  <Page>
    <Reveal as="h1" className="display max-w-[15ch]">
      Give the repetitive work to an agent.
    </Reveal>
    <p className="lede mt-8 max-w-[52ch] text-muted-foreground">
      Every project starts with how your business really runs. Then we build agents that take the repetitive 80%, so your
      people can own the 20% that needs judgment.
    </p>
    <a href={personal.booking} target="_blank" rel="noopener noreferrer" className="btn mt-10">
      Book a call
    </a>

    <section className="mt-24 md:mt-36">
      <h2 className="title">What we take on</h2>
      <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
        {services.map((s) => (
          <li key={s.id} className="border-t border-foreground py-7">
            <Link to={`/services/${s.id}`}>
              <h3 className="sweep inline text-2xl font-semibold tracking-[-0.03em]">{s.title}</h3>
              <p className="mt-3 max-w-[46ch] text-[17px] leading-relaxed text-muted-foreground">{s.shortDescription}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>

    <section className="mt-20 md:mt-32">
      <h2 className="title">How a project runs</h2>
      <ol className="mt-10 grid gap-x-8 gap-y-8 md:grid-cols-5">
        {steps.map((s) => (
          <li key={s.title} className="border-t border-foreground pt-5">
            <h3 className="text-xl font-semibold tracking-[-0.02em]">{s.title}</h3>
            <p className="mt-2 text-[17px] leading-relaxed text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>

    <section className="mt-24 grid gap-x-12 gap-y-16 md:mt-36 md:grid-cols-2">
      {projects
        .filter((p) => p.quote)
        .map((p) => (
          <figure key={p.id}>
            <p className="display">{p.result!.value}</p>
            <blockquote className="lede mt-6 max-w-[44ch]">{p.quote!.text}</blockquote>
            <figcaption className="mt-5 text-[17px]">
              <span className="font-semibold">{p.quote!.author}</span>
              <span className="text-muted-foreground">, {p.quote!.role}</span>
            </figcaption>
          </figure>
        ))}
    </section>
  </Page>
);

export default Business;
