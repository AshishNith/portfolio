import type { Project } from "@/data/projects";

/** A client's site on a screen and a phone. It holds still. */
const Devices = ({ project }: { project: Project }) => (
  <div className="relative pb-[6%] pr-[9%]">
    <div className="aspect-[1.6] overflow-hidden rounded-xl bg-[#0c0e10] p-1 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.5)] md:rounded-2xl md:p-1.5">
      <div className="h-full overflow-hidden rounded-[9px] md:rounded-[11px]">
        <img src={`${project.shots}-desk.webp`} alt={`${project.name} website on a computer`} loading="lazy" className="w-full" />
      </div>
    </div>
    <div className="absolute bottom-0 right-0 aspect-[0.488] w-[21%] overflow-hidden rounded-[14px] bg-[#0c0e10] p-1 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.6)] md:rounded-[24px] md:p-1.5">
      <div className="h-full overflow-hidden rounded-[11px] md:rounded-[19px]">
        <img src={`${project.shots}-phone.webp`} alt={`${project.name} website on a phone`} loading="lazy" className="w-full" />
      </div>
    </div>
  </div>
);

export default Devices;
