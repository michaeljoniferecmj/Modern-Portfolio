import FadeUp from "../animations/FadeUp";

const projects = [
  {
    title: "Inventory Management System",
    description:
      "A full React-based inventory system with authentication, role handling, and real-time data management.",
    tech: ["React", "Supabase", "Tailwind"],
    link: "https://bagsemporiuminventory.bagsemporium.shop/",
  },
  {
    title: "Luxury Bags E-commerce",
    description:
      "Production-ready WordPress e-commerce site with custom UI, SEO optimization, and responsive design.",
    tech: ["WordPress", "Astra", "Elementor"],
    link: "https://bagsemporium.shop/",
  },
  {
    title: "Modern Landing Page",
    description:
      "High-conversion landing page built with performance and UX in mind using modern frontend tooling.",
    tech: ["React", "Vite", "Tailwind"],
    link: "https://your-landing-page.com",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <FadeUp>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              Selected Projects
            </h2>
            <p className="mt-4 text-textMuted max-w-2xl mx-auto">
              A few projects that showcase my approach to clean UI, real-world
              functionality, and performance-focused development.
            </p>
          </div>
        </FadeUp>

        {/* Projects Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <FadeUp key={project.title} delay={index * 0.1}>
              <article className="group relative h-full flex flex-col rounded-2xl border border-borderLight bg-panel backdrop-blur-glass p-6 transition hover:border-accent/40">
                {/* Hover glow */}
                <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition group-hover:opacity-100 bg-[radial-gradient(320px_180px_at_20%_0%,rgba(163,230,53,.18),transparent_65%)]" />

                <h3 className="text-xl font-semibold relative z-10">
                  {project.title}
                </h3>

                <p className="mt-3 text-textMuted text-sm leading-relaxed relative z-10">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2 relative z-10">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-3 py-1 rounded-full border border-borderLight bg-black/20 transition hover:border-accent/40 hover:text-accent"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1 font-medium text-sm text-accent hover:underline relative z-10"
                >
                  View Project →
                </a>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
