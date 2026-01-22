import { useEffect, useState } from "react";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative mt-24 border-t border-borderLight">
      <div className="max-w-6xl mx-auto px-6 py-12 text-center space-y-4">
        {/* Social icons */}
        <div className="flex justify-center gap-5">
          {/* GitHub */}
          <a
            href="https://github.com/michaeljoniferecmj"
            target="_blank"
            rel="noopener noreferrer"
            className="text-textMuted hover:text-accent transition"
            aria-label="GitHub"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .5C5.73.5.5 5.74.5 12.02c0 5.1 3.29 9.42 7.86 10.95.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.54-3.87-1.54-.53-1.35-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.76.41-1.27.75-1.56-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.3 1.19-3.11-.12-.3-.52-1.52.11-3.17 0 0 .97-.31 3.18 1.19a11.1 11.1 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.2-1.5 3.18-1.19 3.18-1.19.63 1.65.23 2.87.11 3.17.74.81 1.19 1.85 1.19 3.11 0 4.43-2.69 5.4-5.25 5.69.42.36.8 1.08.8 2.18v3.24c0 .31.21.66.8.55A11.53 11.53 0 0 0 23.5 12C23.5 5.74 18.27.5 12 .5z" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/michael-ervin-superable-aba1182a4"
            target="_blank"
            rel="noopener noreferrer"
            className="text-textMuted hover:text-accent transition"
            aria-label="LinkedIn"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4.98 3.5a2.5 2.5 0 1 0 .02 5 2.5 2.5 0 0 0-.02-5zM3 8.98h3.96V21H3V8.98zM9.98 8.98h3.8v1.64h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.08V21h-3.96v-5.53c0-1.32-.02-3.02-1.84-3.02-1.85 0-2.13 1.44-2.13 2.92V21H9.98V8.98z" />
            </svg>
          </a>
        </div>

        {/* Powered by line */}
        <p className="text-sm text-textMuted">
          Powered by{" "}
          <span className="text-textPrimary font-medium underline-offset-4 hover:underline transition">
            Vite + React
          </span>{" "}
          — built with a{" "}
          <span className="text-accent font-medium">passionate mindset</span>.
        </p>

        {/* Credit */}
        <p className="text-xs text-textMuted">
          Built & designed by{" "}
          <span className="text-textPrimary font-medium">Your Name</span>
        </p>
      </div>

      {/* Scroll to top */}
      {showTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 w-11 h-11 rounded-full bg-panel backdrop-blur-glass border border-borderLight text-accent hover:bg-black/40 transition shadow-glow"
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}
    </footer>
  );
}
