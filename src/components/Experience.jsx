import FadeUp from "../animations/FadeUp";

const steps = [
  {
    title: "Understand the problem",
    description:
      "I start by understanding the goal, users, and constraints. This helps me avoid overengineering and focus on what actually matters.",
  },
  {
    title: "Plan the structure",
    description:
      "Before coding, I break the feature or page into logical components and data flow, keeping scalability and readability in mind.",
  },
  {
    title: "Build with clean UI",
    description:
      "I focus on clean layouts, consistent spacing, and accessible components using React and Tailwind CSS.",
  },
  {
    title: "Optimize & refine",
    description:
      "I review performance, responsiveness, and edge cases, then refine interactions to ensure everything feels smooth and intentional.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-16 md:py-24 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <FadeUp>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight md:leading-snug">
              How I Work
            </h2>
            <p className="mt-4 text-textMuted max-w-2xl mx-auto">
              My approach is simple: understand the problem, build clean
              solutions, and continuously improve the experience.
            </p>
          </div>
        </FadeUp>

        {/* Steps */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 auto-rows-fr">
          {steps.map((step, index) => (
            <FadeUp key={step.title} delay={index * 0.1}>
              <div className="relative h-full rounded-2xl border border-borderLight bg-panel backdrop-blur-glass p-6 hover:bg-white/10 transition flex flex-col">
                {/* Step number */}
                <span className="absolute -top-4 -left-4 w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-accent to-accentAlt text-black font-bold shadow-glow">
                  {index + 1}
                </span>

                <h3 className="text-base md:text-lg font-semibold mt-4">
                  {step.title}
                </h3>

                <p className="mt-3 text-textMuted text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
