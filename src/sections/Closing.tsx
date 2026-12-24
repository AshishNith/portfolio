import { personal } from "@/data/personal";
import { Reveal } from "@/lib/motion";

const Closing = () => (
  <section id="contact" className="relative min-h-svh overflow-hidden">
    <div
      data-sand="face"
      data-sand-align="0.5,0"
      className="relative mx-auto h-[78svh] w-full md:absolute md:right-[-2%] md:top-[4%] md:h-[116svh] md:w-[56%]"
    />
    <div className="wrap relative z-10 -mt-[14svh] flex flex-col justify-end pb-16 md:mt-0 md:min-h-svh md:pb-20">
      <Reveal as="h2" stretch className="display max-w-[10ch]">
        What does your team still do by hand?
      </Reveal>
      <p className="lede mt-8 max-w-[36ch]">
        Tell me in a 30-minute call. We will find the first thing worth handing to an agent.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={personal.booking} target="_blank" rel="noopener noreferrer" className="btn">
          Book a call
        </a>
        <a href={personal.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-quiet bg-background">
          Message on WhatsApp
        </a>
      </div>
      <a href={`mailto:${personal.email}`} className="sweep mt-8 self-start py-1 text-lg font-semibold">
        {personal.email}
      </a>
    </div>
  </section>
);

export default Closing;
