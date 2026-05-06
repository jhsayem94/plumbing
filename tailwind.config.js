/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2370ca",
        "primary-dark": "#1f2937",
        surface: "#f7f9fc",
        stroke: "#d7e1ec",
        ink: "#0f172a",
        muted: "#64748b"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        serif: ["var(--font-playfair)", "serif"]
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15, 23, 42, 0.08)"
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top left, rgba(35,112,202,0.18), transparent 30%), linear-gradient(rgba(17,24,39,0.93), rgba(17,24,39,0.93)), linear-gradient(120deg, rgba(255,255,255,0.04) 0, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 76px), linear-gradient(30deg, rgba(255,255,255,0.04) 0, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 76px)"
      }
    }
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        lutonplumb: {
          primary: "#2370ca",
          secondary: "#e8f0fb",
          accent: "#0f172a",
          neutral: "#1f2937",
          "base-100": "#ffffff",
          "base-200": "#f7f9fc",
          "base-300": "#e9eff6",
          info: "#93c5fd",
          success: "#22c55e",
          warning: "#f59e0b",
          error: "#ef4444"
        }
      }
    ]
  }
};
