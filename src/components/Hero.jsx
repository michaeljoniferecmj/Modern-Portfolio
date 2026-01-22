import FadeUp from "../animations/FadeUp";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(700px_350px_at_15%_15%,rgba(163,230,53,.25),transparent_65%),radial-gradient(700px_350px_at_85%_20%,rgba(229,231,235,.18),transparent_65%)]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Role Badge */}
        <FadeUp>
          <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-borderLight bg-panel backdrop-blur-glass text-textMuted text-sm">
            <span className="w-2 h-2 rounded-full bg-gradient-to-r from-accent to-accentAlt" />
            Junior Frontend Developer · React & UI Development
          </span>
        </FadeUp>

        {/* Headline */}
        <FadeUp delay={0.1}>
          <h1 className="mt-6 text-4xl md:text-6xl font-bold leading-tight md:leading-snug text-textPrimary">
            I build clean, responsive
            <br className="hidden md:block" />
            web interfaces with modern frontend tools.
          </h1>
        </FadeUp>

        {/* Subheading */}
        <FadeUp delay={0.2}>
          <p className="mt-6 text-base md:text-lg text-textMuted max-w-2xl mx-auto leading-relaxed">
            I’m a self-taught junior frontend developer focused on React,
            Tailwind CSS, and modern JavaScript. I build responsive,
            user-friendly interfaces and continuously improve my skills through
            real-world projects and hands-on learning. I’m seeking a remote role
            where I can grow, contribute, and collaborate with a team.
          </p>
        </FadeUp>

        {/* Trust signals */}
        <FadeUp delay={0.3}>
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-textMuted">
            <span className="flex items-center gap-2">
              ✔ Real-world frontend projects
            </span>
            <span className="flex items-center gap-2">
              ✔ React · Tailwind CSS · JavaScript
            </span>
            <span className="flex items-center gap-2">
              ✔ Remote-ready & self-driven learner
            </span>
          </div>
        </FadeUp>

        {/* Mini stats */}
        <FadeUp delay={0.4}>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {[
              { value: "3+", label: "Projects Built" },
              { value: "1+", label: "Year Learning & Building" },
              { value: "Modern", label: "Frontend Stack" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-borderLight bg-panel backdrop-blur-glass py-4"
              >
                <div className="text-2xl font-bold text-textPrimary">
                  {item.value}
                </div>
                <div className="text-sm text-textMuted mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </FadeUp>

        {/* CTAs */}
        <FadeUp delay={0.5}>
          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#projects"
              className="w-full sm:w-auto px-6 py-3 rounded-full font-semibold text-black bg-gradient-to-r from-accent to-accentAlt shadow-glow hover:scale-105 transition"
            >
              View My Work
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-borderLight bg-panel backdrop-blur-glass text-sm font-medium transition hover:border-accent/40 hover:text-accent"
            >
              View Resume
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
