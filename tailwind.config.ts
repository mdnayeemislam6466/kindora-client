import type { Config } from "tailwindcss";
const config: Config = { darkMode: ["class"], content: ["./src/**/*.{ts,tsx}"], theme: { extend: { colors: { ink: "#17251f", forest: "#174b38", lime: "#c8ed78", paper: "#f7f8f3" }, borderRadius: { "2xl": "1.25rem" } } }, plugins: [require("tailwindcss-animate")] };
export default config;
