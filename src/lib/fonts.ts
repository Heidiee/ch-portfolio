import { Instrument_Serif, Poppins, Slabo_13px } from "next/font/google";

// Site fonts: Poppins (body/UI), Slabo 13px (display headings), Instrument Serif (accents).
export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-poppins",
  display: "swap",
});

// Display face (replaces Bricolage Grotesque). Slabo 13px ships a single 400 weight.
export const slabo = Slabo_13px({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-slabo",
  display: "swap",
});

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic", "normal"],
  variable: "--font-instrument",
  display: "swap",
});

export const fontVariables = `${poppins.variable} ${slabo.variable} ${instrumentSerif.variable}`;
