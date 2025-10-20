import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        adust: { blue: "#0a4ca3", teal: "#0cb1a2", navy: "#0b1e3f", sky: "#2fa9ff" }
      },
      backgroundImage: {
        "adust-gradient": "linear-gradient(90deg, #0a4ca3 0%, #0cb1a2 100%)"
      }
    }
  },
  plugins: [],
};
export default config;
