import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BeMo - Where Missions Gain Momentum",
  description:
    "Connect funding, communications, and execution in one shared system. Built for nonprofits that want clarity and momentum.",
  openGraph: {
    title: "BeMo - Where Missions Gain Momentum",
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
    <html lang="en">
      <head>
        <meta name="theme-color" content="#0066FF" />
      </head>
      <body className="bg-dark text-white font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
