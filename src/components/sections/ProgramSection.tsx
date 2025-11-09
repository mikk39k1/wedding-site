"use client";

import { useRef, useState } from "react";
import {
  motion,
  type MotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";

type ProgramItem = {
  time: string;
  title: string;
  description: string;
};

const programItems: ProgramItem[] = [
  {
    time: "15:00",
    title: "Ankomst",
    description: "Vi byder jer velkommen med kolde bobler og lette snacks i haven.",
  },
  {
    time: "15:15",
    title: "Vielse i haven",
    description: "Ceremonien foregår under åben himmel ude i haven under åben himmel.",
  },
  {
    time: "15:30",
    title: "Hygge i haven",
    description:
      "Der vil blive serveret bryllupskage, salte snacks og arrangeret havespil man kan hygge sig med i haven.",
  },
  {
    time: "18:00",
    title: "Festmiddag & taler",
    description: "Vi sætter os til bords for en aften med taler, grin og god mad.",
  },
  {
    time: "23:00",
    title: "Fest & ballade",
    description:
      "Der vil blive rykket en smule rundt på borde og derefter bliver dansegulvet varmt. Vi håber i kridter danseskoene og danser til langt ud på natten, sammen med os.",
  },
];

type ProgramStepProps = {
  item: ProgramItem;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
};

function ProgramStep({ item, index, total, progress }: ProgramStepProps) {
  const start = index / total;
  const end = (index + 1) / total;
  const isLast = index === total - 1;

  const opacity = isLast
    ? useTransform(progress, [start, Math.min(start + 0.12, 0.999), 1], [0, 1, 1])
    : useTransform(progress, [start, start + 0.12, end - 0.18, end], [0, 1, 1, 0]);

  const translateY = isLast
    ? useTransform(progress, [start, 1], [60, 0])
    : useTransform(progress, [start, end], [60, -60]);

  return (
    <motion.article
      className="absolute inset-0 mx-auto flex h-2/3 w-full max-w-3xl flex-col justify-center gap-6 text-gray-900"
      style={{ opacity, y: translateY }}
    >
      <div className="flex items-baseline gap-4 text-gray-500">
        <span className="text-sm font-semibold uppercase tracking-[0.35em] text-gray-400">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="text-3xl font-light text-gray-900 sm:text-4xl">{item.time}</span>
      </div>
      <h3 className="text-3xl font-light tracking-tight text-gray-900 sm:text-4xl">{item.title}</h3>
      <p className="text-lg leading-relaxed text-gray-600">{item.description}</p>
    </motion.article>
  );
}

type ProgramProgressProps = {
  total: number;
  activeIndex: number;
  progress: MotionValue<number>;
};

function ProgramProgress({ total, activeIndex, progress }: ProgramProgressProps) {
  const progressWidth = useTransform(progress, [0, 1], ["0%", "100%"]);

  return (
    <div className="mx-auto mb-10 flex w-full max-w-3xl flex-col gap-4">
      <div className="flex items-center justify-between text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-gray-400 sm:text-xs">
        <span>Punkt {String(activeIndex + 1).padStart(2, "0")}</span>
        <div className="relative mx-6 hidden flex-1 items-center justify-center sm:flex">
          <div className="h-px w-full bg-gray-200/60" />
          <motion.span
            className="absolute left-0 h-px bg-gray-900"
            style={{ width: progressWidth }}
          />
        </div>
        <span>{String(total).padStart(2, "0")}</span>
      </div>
      <div className="relative h-2 w-full overflow-hidden rounded-full bg-gray-200/70">
        <motion.div
          className="absolute left-0 top-0 h-full rounded-full bg-gray-900"
          style={{ width: progressWidth }}
        />
        <div className="absolute inset-0 flex items-center justify-between px-[1px]">
          {Array.from({ length: total }).map((_, index) => (
            <ProgramProgressMarker
              key={index}
              index={index}
              total={total}
              activeIndex={activeIndex}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

type ProgramProgressMarkerProps = {
  index: number;
  total: number;
  activeIndex: number;
};

function ProgramProgressMarker({ index, total, activeIndex }: ProgramProgressMarkerProps) {
  const leftPercentage = total === 1 ? 0 : (index / (total - 1)) * 100;
  const status = index < activeIndex ? "complete" : index === activeIndex ? "active" : "upcoming";

  const statusClassName =
    status === "complete"
      ? "border-gray-900 bg-gray-900/80 shadow-[0_0_0_2px_rgba(148,163,184,0.35)]"
      : status === "active"
        ? "size-3.5 border-gray-900 bg-gray-900 shadow-[0_0_0_3px_rgba(15,23,42,0.25)]"
        : "border-gray-300 bg-white/90";

  return (
    <span
      className={`absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 transform rounded-full border transition-all duration-300 ${statusClassName}`}
      style={{ left: `${leftPercentage}%` }}
    />
  );
}

export function ProgramSection() {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress } = useScroll({
    target: scrollContainerRef,
    offset: ["start start", "end end"],
  });

  const totalItems = programItems.length;

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const nextIndex = Math.min(totalItems - 1, Math.max(0, Math.round(value * (totalItems - 1))));

    if (nextIndex !== activeIndexRef.current) {
      activeIndexRef.current = nextIndex;
      setActiveIndex(nextIndex);
    }
  });

  return (
    <section
      id="program"
      className="relative flex flex-col gap-10 px-6 pb-12 pt-12 sm:px-8 md:px-16 lg:px-28"
    >
      <header className="max-w-xl">
        <h2 className="mt-4 text-4xl tracking-wide text-gray-900 font-light mb-4">Program</h2>
        <p className="mt-3 text-base text-gray-600 sm:text-base">
          Scroll roligt gennem programmet – hvert højdepunkt foldes ud midt på skærmen, inden du
          bevæger dig videre til den næste oplevelse.
        </p>
      </header>

      <div className="relative mt-2">
        <div
          ref={scrollContainerRef}
          className="relative"
          style={{ height: `${totalItems * 100}vh` }}
        >
          <div className="sticky top-20 flex h-[calc(100vh-10rem)] flex-col items-center justify-center gap-12">
            <ProgramProgress
              total={totalItems}
              activeIndex={activeIndex}
              progress={scrollYProgress}
            />
            <div className="relative h-2/3 w-full max-w-4xl">
              <div className="pointer-events-none absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-gray-200 to-transparent sm:block" />
              {programItems.map((item, index) => (
                <ProgramStep
                  key={item.time}
                  item={item}
                  index={index}
                  total={totalItems}
                  progress={scrollYProgress}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
