export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0F1218", // graphite background
        panel: "rgba(255,255,255,0.05)",
        borderLight: "rgba(255,255,255,0.12)",
        textPrimary: "rgba(255,255,255,0.92)",
        textMuted: "rgba(255,255,255,0.6)",
        accent: "#A3E635", // lime
        accentAlt: "#E5E7EB", // snow
      },
      boxShadow: {
        glow: "0 18px 60px rgba(163,230,53,.35)",
      },
      backdropBlur: {
        glass: "10px",
      },
    },
  },
  plugins: [],
};
