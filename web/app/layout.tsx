import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const SITE_NAME = "Alzario Infrastructure";

export const metadata: Metadata = {
  metadataBase: new URL("https://alzario.com"),
  title: {
    default: `${SITE_NAME} — Developer & Contractor · Civil & Interior`,
    template: `%s · ${SITE_NAME}`,
  },
  description:
    "Alzario Infrastructure is a construction management, civil contracting and interior decoration firm delivering premium turnkey projects with integrity, precision and superior workmanship.",
  keywords: [
    "construction company Delhi",
    "civil contractor",
    "interior decorator",
    "turnkey projects",
    "building construction",
    "Alzario Infrastructure",
  ],
  openGraph: {
    title: SITE_NAME,
    description:
      "Premium construction, civil contracting and turnkey interior execution.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        {children}
      </body>
    </html>
  );
}
