import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Project } from "@/data/projects";
import { reducedMotion } from "@/lib/motion";

/** How far a capture can scroll is only known once it has loaded. */
const measure = () => ScrollTrigger.refresh();

/** A client's site on a screen and a phone. Both scroll as the page does. */
const Devices = ({ project }: { project: Project }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLImageElement>("img").forEach((img) => {
        gsap.to(img, {
          y: () => Math.min(0, img.parentElement!.offsetHeight - img.offsetHeight),
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top 60%", end: "bottom top", scrub: 0.4, invalidateOnRefresh: true },
        });
      });
      gsap.fromTo(
        ".device-phone",
        { yPercent: 14 },
        { yPercent: -10, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } },
      );
    }, ref);
    return () => ctx.revert();
  }, [project.id]);

  return (
    <div ref={ref} className="relative pb-[6%] pr-[9%]">
      <div className="aspect-[1.6] overflow-hidden rounded-xl bg-[#0c0e10] p-1 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.5)] md:rounded-2xl md:p-1.5">
        <div className="h-full overflow-hidden rounded-[9px] md:rounded-[11px]">
          <img src={`${project.shots}-desk.webp`} alt={`${project.name} website on a computer`} onLoad={measure} className="w-full" />
        </div>
      </div>
      <div className="device-phone absolute bottom-0 right-0 aspect-[0.488] w-[21%] overflow-hidden rounded-[14px] bg-[#0c0e10] p-1 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] md:rounded-[30px] md:p-1.5">
        <div className="h-full overflow-hidden rounded-[11px] md:rounded-[25px]">
          <img src={`${project.shots}-phone.webp`} alt={`${project.name} website on a phone`} onLoad={measure} className="w-full" />
        </div>
      </div>
    </div>
  );
};

export default Devices;
