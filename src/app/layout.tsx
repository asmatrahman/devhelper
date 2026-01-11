import type { Metadata } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "DevHelper - Developer Daily Tools",
  description: "Privacy-first, offline-friendly developer tools. JWT decoder, Base64 encoder, UUID generator, timestamp converter, regex tester - all in one clean interface.",
  keywords: ["developer tools", "JWT decoder", "Base64", "UUID generator", "timestamp converter", "regex tester"],
  authors: [{ name: "AsmatRahman" , url: "http://asmatrahman.github.io/" }],
  openGraph: {
    title: "DevHelper - Developer Daily Tools",
    description: "Privacy-first, offline-friendly developer tools.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
