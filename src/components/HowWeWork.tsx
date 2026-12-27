import {
  MessageSquare,
  FileText,
  PenTool,
  Code2,
  Rocket,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discuss",
    description:
      "We learn your goals, audience and the pages you need.",
    icon: MessageSquare,
  },
  {
    number: "02",
    title: "Proposal",
    description:
      "You get a written scope, timeline and price with no hidden charges.",
    icon: FileText,
  },
  {
    number: "03",
    title: "Design",
    description:
      "A custom layout that matches your brand on every screen.",
    icon: PenTool,
  },
  {
    number: "04",
    title: "Develop & Test",
    description:
      "Clean PHP development, testing and speed optimization.",
    icon: Code2,
  },
  {
    number: "05",
    title: "Launch & Support",
    description:
      "Go live with SSL, then get free post-launch support.",
    icon: Rocket,
  },
];

export default function HowWeWork() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f9faff] via-white to-[#f4f6ff] px-5 py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow & Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-violet-200 bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#17265e] shadow-sm">
            <span className="h-0.5 w-4 bg-violet-600" />
            How We Work
          </div>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#10183f] sm:text-5xl">
            From idea to launch in{" "}
            <span className="bg-gradient-to-r from-blue-600 via-violet-600 to-purple-600 bg-clip-text text-transparent">
              5 clear steps
            </span>
          </h2>
        </div>

        {/* Steps Timeline */}
        <div className="relative mt-14">
          {/* Desktop Connector Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[10%] right-[10%] top-8 hidden h-0.5 bg-gradient-to-r from-blue-500/35 via-violet-600 to-purple-600/35 md:block"
          />

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-5 md:gap-5">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="group relative flex flex-col items-center text-center"
                >
                  {/* Icon Tile */}
                  <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-violet-600 to-purple-600 text-white shadow-lg shadow-violet-600/20 ring-8 ring-white transition-transform duration-300 group-hover:-translate-y-1">
                    <Icon className="h-7 w-7" strokeWidth={2.2} />
                  </div>

                  {/* Step Label */}
                  <span className="mt-6 text-xs font-bold uppercase tracking-widest text-violet-600">
                    Step {step.number}
                  </span>

                  {/* Title */}
                  <h3 className="mt-1.5 text-lg font-extrabold text-[#10183f]">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 max-w-[220px] text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
