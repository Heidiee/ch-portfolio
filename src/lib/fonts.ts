import { Bricolage_Grotesque, Instrument_Serif, Poppins } from "next/font/google";

// Fonts used by the Framer text styles (see docs/design-tokens.json → fonts).
export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-poppins",
  display: "swap",
});

export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic", "normal"],
  variable: "--font-instrument",
  display: "swap",
});

export const fontVariables = `${poppins.variable} ${bricolage.variable} ${instrumentSerif.variable}`;
