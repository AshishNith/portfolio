import { Link, useParams } from "react-router-dom";
import Devices from "@/components/Devices";
import Page from "@/components/Page";
import { RunPanel } from "@/components/Run";
import { automations, projects } from "@/data/projects";
import { Reveal } from "@/lib/motion";
import NotFound from "./NotFound";

const ProjectDetail = () => {
  const { id } = useParams();
  const index = projects.findIndex((p) => p.id === id);
  if (index < 0) return <NotFound />;
  const project = projects[index];
  const automation = automations.find((p) => p.id === id);
  const next = projects[(index + 1) % projects.length];

  return (
    <Page key={project.id}>
      <Reveal as="h1" className="display">
        {project.name}
      </Reveal>
      <p className="lede mt-6 max-w-[40ch] text-muted-foreground">{project.line}</p>
      <div className="mt-12 md:mt-16">
        {automation ? (
          <RunPanel project={automation} />
        ) : (
          <div style={{ background: project.ground }} className="-mx-5 px-5 py-14 md:-mx-10 md:px-[16%] md:py-24">
            <Devices project={project} />
          </div>
        )}
      </div>

      <div className="mt-16 grid gap-x-12 gap-y-12 md:mt-24 md:grid-cols-12">
        <div className="space-y-12 md:col-span-7">
          <section>
            <h2 className="title">The problem</h2>
            <p className="lede mt-4 max-w-[56ch] text-muted-foreground">{project.challenge}</p>
          </section>
          <section>
            <h2 className="title">What we built</h2>
            <p className="lede mt-4 max-w-[56ch] text-muted-foreground">{project.solution}</p>
          </section>
        </div>
        <dl className="space-y-8 md:col-span-4 md:col-start-9">
          {project.result && (
            <div>
              <dt className="sr-only">Result</dt>
              <dd>
                <span className="block display">{project.result.value}</span>
                <span className="mt-2 block text-[17px] text-muted-foreground">{project.result.label}</span>
              </dd>
            </div>
          )}
          {project.days && (
            <div>
              <dt className="font-semibold">Delivered in</dt>
              <dd className="mt-1.5 text-[17px] text-muted-foreground">{project.days} days</dd>
            </div>
          )}
          {[
            { title: "Scope", list: project.built },
            { title: "Built with", list: project.tech },
          ].map(({ title, list }) => (
            <div key={title}>
              <dt className="font-semibold">{title}</dt>
              {list.map((x) => (
                <dd key={x} className="mt-1.5 text-[17px] text-muted-foreground">
                  {x}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      </div>

      {project.quote && (
        <figure className="mt-24 md:mt-36">
          <blockquote className="max-w-[34ch] title">
            {project.quote.text}
          </blockquote>
          <figcaption className="mt-6 text-[17px]">
            <span className="font-semibold">{project.quote.author}</span>
            <span className="text-muted-foreground">, {project.quote.role}</span>
          </figcaption>
        </figure>
      )}

      <section className="mt-24 grid items-center gap-x-12 gap-y-10 md:mt-36 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 className="title">{automation && project.shots ? "The site in front of it" : "See it live"}</h2>
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="sweep mt-5 inline-block py-1 text-lg font-semibold">
            {new URL(project.url).hostname}
          </a>
        </div>
        {automation && project.shots && (
          <div className="md:col-span-6 md:col-start-7">
            <Devices project={project} />
          </div>
        )}
      </section>

      <Link to={`/projects/${next.id}`} className="mt-24 block border-t border-foreground pt-6 md:mt-36">
        <span className="text-[17px] text-muted-foreground">Next project</span>
        <span className="display block">{next.name}</span>
      </Link>
    </Page>
  );
};

export default ProjectDetail;
