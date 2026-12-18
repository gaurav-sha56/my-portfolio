import type { Metadata, Viewport } from "next";
import { Anton, Caveat, Manrope } from "next/font/google";
import { Buddy } from "@/components/mascot/Buddy";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://gaurav-sharma-iota.vercel.app"),
  title: "Gaurav Sharma | Portfolio",
  description:
    "Software engineer: full-stack apps, hosting and scaling, plus agentic AI and LLM projects.",
  openGraph: {
    title: "Gaurav Sharma | Portfolio",
    description:
      "Software engineer: full-stack apps, hosting and scaling, plus agentic AI and LLM projects.",
    url: "https://gaurav-sharma-iota.vercel.app",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Gaurav Sharma Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gaurav Sharma | Portfolio",
    description:
      "Software engineer: full-stack apps, hosting and scaling, plus agentic AI and LLM projects.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${caveat.variable} ${manrope.variable}`}
    >
      <body>
        {children}
        <Buddy />
      </body>
    </html>
  );
}
