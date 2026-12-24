import { useEffect, useRef } from "react";
import gsap from "gsap";
import { reducedMotion, Reveal } from "@/lib/motion";

const own = [
  {
    name: "Desk Studio",
    text: "A free, open-source app that restyles Windows 11: widgets, live wallpaper, a dock and a Dynamic Island.",
    url: "https://ashishnith.github.io/desk-studio/",
  },
  {
    name: "goranai.daily",
    text: "The day's AI news, turned into Instagram carousels by a pipeline that runs without me.",
    url: "https://github.com/AshishNith/goranai-daily",
  },
];

const OffDuty = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".seat",
        { yPercent: 26 },
        { yPercent: 0, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 70%", end: "bottom bottom", scrub: true } },
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="off-duty" className="relative z-10 pt-[4svh]">
      <div className="wrap">
        <Reveal as="h2" stretch className="display max-w-[14ch]">
          After hours, I build for myself.
        </Reveal>
        <ul className="mt-12 border-t border-border">
          {own.map((o) => (
            <li key={o.name} className="border-b border-border">
              <a
                href={o.url}
                target="_blank"
                rel="noopener noreferrer"
                className="row-link relative grid gap-x-12 gap-y-3 py-7 md:grid-cols-12 md:items-center md:py-9"
              >
                <h3 className="row-name md:col-span-7">{o.name}</h3>
                <p className="max-w-[46ch] text-[17px] leading-relaxed text-muted-foreground md:col-span-5">{o.text}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div ref={ref} className="relative mt-[18svh] overflow-hidden pb-[6svh] md:h-[125svh] md:min-h-[820px] md:pb-0">
        <div
          data-sand="ridge"
          data-sand-align="0.5,0"
          className="absolute -inset-x-[45%] top-[16%] h-[52%] md:inset-x-[-4%] md:top-[17%] md:h-[74%]"
        />
        <div className="wrap relative flex h-full flex-col md:justify-between">
          <Reveal as="h2" stretch className="display">
            Then I go uphill.
          </Reveal>
          <img
            src="/photos/seat.webp"
            alt="Ashish sitting on a stone wall beside a hand-painted sign that reads Rest in Peaks"
            width={720}
            height={494}
            loading="lazy"
            className="seat mt-[24svh] w-[112%] max-w-none self-center md:absolute md:bottom-0 md:right-[2%] md:mt-0 md:w-[min(56vw,860px)]"
          />
          <Reveal className="lede mt-6 max-w-[36ch] md:mb-[9svh] md:mt-0 md:max-w-[30ch]">
            I come from East Champaran in Bihar. Mechanical engineering took me to NIT Hamirpur, in the Himalayan foothills, and
            the mountains stuck.
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default OffDuty;
