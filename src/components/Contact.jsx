import FadeUp from "../animations/FadeUp";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(700px_350px_at_20%_20%,rgba(163,230,53,.22),transparent_65%),radial-gradient(700px_350px_at_80%_30%,rgba(229,231,235,.16),transparent_65%)]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <FadeUp>
          <span className="inline-block text-accentAlt text-sm font-semibold tracking-wide uppercase">
            Let’s Work Together
          </span>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold leading-tight">
            Interested in working together?
          </h2>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className="mt-6 text-textMuted max-w-2xl mx-auto text-lg">
            I’m open to frontend developer roles, freelance projects, and
            collaborations. If you’re looking for someone who values clean UI,
            performance, and thoughtful implementation, let’s talk.
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <div className="mt-10 flex justify-center gap-4 flex-wrap">
            {/* Email CTA */}
            <a
              href="mailto:michaeljoniferecmj@gmail.com?subject=Frontend%20Developer%20Opportunity&body=Hi%20Mike,%0A%0AI%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect.%0A%0ABest%20regards,"
              className="w-full sm:w-auto px-6 py-3 rounded-full font-semibold text-black bg-gradient-to-r from-accent to-accentAlt shadow-glow hover:scale-105 transition"
            >
              Email Me
            </a>

            {/* Resume / LinkedIn */}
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
