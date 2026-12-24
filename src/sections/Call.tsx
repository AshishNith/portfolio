import { useRef } from "react";
import { stepState, useStep, Words } from "@/lib/motion";

const lines = [
  { who: "Caller", text: "Hello, kal aap log khule ho?" },
  { who: "Your agent", text: "Ji haan, subah 10 baje se. Aapke liye slot book kar doon?" },
  { who: "Caller", text: "Haan, 11 baje ka." },
  { who: "Your agent", text: "Ho gaya. Details aapke WhatsApp par bhej di hain." },
];
const after = ["Slot booked for 11 am", "Details sent on WhatsApp", "New lead saved in the CRM"];
const TRAVEL = 430;
const marks = [70, 130, 205, 260, 335].map((v) => v / TRAVEL);

/** What an agent does, shown as one late-night call. The sand is the voice. */
const Call = () => {
  const ref = useRef<HTMLElement>(null);
  const step = useStep(ref, marks);
  const talking = step >= 1 && step <= lines.length;

  return (
    <section ref={ref} data-sand-scope className="relative z-10" style={{ height: `${TRAVEL + 100}svh` }} aria-labelledby="call-title">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div
          data-sand="wave"
          data-sand-range={`${-55 / TRAVEL},${45 / TRAVEL}`}
          data-sand-pulse={talking ? (lines[step - 1].who === "Caller" ? 0.85 : 1) : 0}
          className="absolute inset-x-[4%] bottom-[34%] top-[34%] md:inset-x-[7%]"
        />
        <div className="wrap relative h-full">
          <div data-step={stepState(0, step)} className="absolute inset-x-5 top-[14%] md:inset-x-10 md:top-[13%]">
            <h2 id="call-title" className="display max-w-[16ch]">
              <Words>It is 11:47 pm. The phone rings.</Words>
            </h2>
          </div>
          <p data-step={stepState(0, step)} className="lede absolute inset-x-5 bottom-[9%] max-w-[34ch] md:inset-x-10">
            <Words>Here is how an agent would take it.</Words>
          </p>
          {lines.map((l, i) => {
            const agent = l.who !== "Caller";
            return (
              <div
                key={l.text}
                data-step={stepState(i + 1, step)}
                className={`absolute inset-x-5 md:inset-x-10 ${agent ? "top-[70%] md:flex md:flex-col md:items-end" : "top-[14%] md:top-[13%]"}`}
              >
                <p className="step-fade mb-2 text-[17px] text-muted-foreground">{l.who}</p>
                <p lang="hi-Latn" className={`title max-w-[24ch] ${agent ? "md:text-right" : ""}`}>
                  <Words>{l.text}</Words>
                </p>
              </div>
            );
          })}
          <div data-step={stepState(lines.length + 1, step)} className="absolute inset-x-5 top-[14%] md:inset-x-10 md:top-[13%]">
            <p className="display max-w-[16ch]">
              <Words>Nobody on your team woke up.</Words>
            </p>
          </div>
          <ul
            data-step={stepState(lines.length + 1, step)}
            className="absolute inset-x-5 bottom-[9%] grid gap-x-10 gap-y-3 md:inset-x-10 md:grid-cols-3"
          >
            {after.map((a) => (
              <li key={a} className="step-fade border-t border-foreground/25 pt-3 text-[17px] font-medium md:pt-4 md:text-xl">
                <Words>{a}</Words>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Call;
