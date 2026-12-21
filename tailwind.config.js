/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        pine: "#14532D",
        forest: "#166534",
        emerald: "#10B981",
        mint: "#DCFCE7",
        canvas: "#F5F7F5",
        ink: "#172B24",
        mute: "#64748B",
        gold: "#EAB308",
        sage: "#E7F0E4",
      },
      fontFamily: {
        sans: ["Manrope", "Segoe UI", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(23, 43, 36, 0.04), 0 10px 28px rgba(23, 43, 36, 0.05)",
        shell: "0 24px 60px rgba(23, 43, 36, 0.08)",
      },
      borderRadius: {
        card: "1.35rem",
      },
    },
  },
  plugins: [],
};
