/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#2563EB",
          teal: "#10B981",
          navy: "#1E293B",
          amber: "#F59E0B",
          bg: "#F8FAFF",
        },
      },
    },
  },
  plugins: [],
};
