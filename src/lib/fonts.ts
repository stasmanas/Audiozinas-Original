import localFont from "next/font/local";

// Full IBM Plex faces (Latin Extended included) so every Lithuanian diacritic
// renders in the same family instead of falling back to a system font.
export const fontSans = localFont({
  src: [
    { path: "../assets/fonts/ibm-plex/ibm-plex-sans-400.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/ibm-plex/ibm-plex-sans-500.woff2", weight: "500", style: "normal" },
    { path: "../assets/fonts/ibm-plex/ibm-plex-sans-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
});

export const fontMono = localFont({
  src: [
    { path: "../assets/fonts/ibm-plex/ibm-plex-mono-400.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/ibm-plex/ibm-plex-mono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
});

export const fontVariables = `${fontSans.variable} ${fontMono.variable}`;
