import type { Metadata } from "next";
import { Inter, Nunito } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
  weight: ["800", "900"],
});

export const metadata: Metadata = {
  title: "BeMo — Where Missions Gain Momentum",
  description:
    "Connect funding, communications, and execution in one shared system. Built for nonprofit teams that want clarity, not chaos.",
  openGraph: {
    title: "BeMo — Where Missions Gain Momentum",
    description:
      "Connect funding, communications, and execution in one shared system.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${nunito.variable}`}>
      <head>
        <meta name="theme-color" content="#05347E" />
      </head>
      <body className="bg-[#F8FAFE] text-sapphire-900 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
