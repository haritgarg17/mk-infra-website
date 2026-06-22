import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "MK Infra | Engineering Excellence & Infrastructure Development",
  description:
    "MK Infra delivers world-class infrastructure development, commercial construction, industrial projects, civil engineering, and structural solutions with premium quality and precision.",
  keywords: [
    "MK Infra",
    "Infrastructure Development",
    "Commercial Construction",
    "Industrial Projects",
    "Civil Engineering",
    "Luxury Construction Brand",
    "India Construction Company",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full scroll-smooth`}
    >
      <body className="font-sans min-h-full bg-white text-primary selection:bg-accent selection:text-primary antialiased">
        <LenisProvider>
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
