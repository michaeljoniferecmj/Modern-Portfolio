import FadeUp from "../animations/FadeUp";

const skills = [
  "React",
  "JavaScript (ES6+)",
  "Tailwind CSS",
  "HTML & CSS",
  "Vite",
  "GSAP",
  "Supabase",
  "WordPress",
  "Git & GitHub",
  "Responsive Design",
  "Performance Optimization",
  "UI / UX Fundamentals",
];

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid gap-16 md:grid-cols-2 items-center">
          {/* Text side */}
          <div>
            <FadeUp>
              <span className="inline-block text-accentAlt text-sm font-semibold tracking-wide uppercase">
                About Me
              </span>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight md:leading-snug">
                I focus on building interfaces that feel
                <span className="text-accentAlt"> fast</span>,
                <span className="text-accent"> clean</span>, and
                <span className="text-accentAlt"> intuitive</span>.
              </h2>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p className="mt-6 text-textMuted leading-relaxed">
                I’m a self-taught frontend developer with hands-on experience
                building real-world projects using React, Tailwind CSS, and
                modern tooling. I enjoy turning complex requirements into
                simple, usable interfaces that perform well across devices.
              </p>
            </FadeUp>

            <FadeUp delay={0.3}>
              <p className="mt-4 text-textMuted leading-relaxed">
                I care deeply about clean code, thoughtful UI decisions, and
                continuous learning. I’m comfortable working independently or as
                part of a team, and I adapt quickly to new tools and workflows.
              </p>
            </FadeUp>
          </div>

          {/* Skills side */}
          <div>
            <FadeUp delay={0.2}>
              <div className="rounded-2xl border border-borderLight bg-panel backdrop-blur-glass p-8">
                <h3 className="text-xl font-semibold mb-6">Skills & Tools</h3>

                <div className="flex flex-wrap gap-3">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full text-sm border border-borderLight bg-black/20 hover:bg-white/10 transition"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
