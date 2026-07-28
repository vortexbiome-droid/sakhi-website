import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Sakhi AI — India's First AI Period Tracker with SMS Alerts",
  description:
    "Sakhi AI predicts your period 72 hours in advance and sends alerts via Push + SMS — even on 2G. Works for every Indian woman.",
  metadataBase: new URL("https://sakhiai.in"),
  openGraph: {
    title: "Sakhi AI — India's First AI Period Tracker",
    description:
      "Predicts your period 72 hours in advance. Push + SMS alerts, even on 2G.",
    url: "https://sakhiai.in",
    siteName: "Sakhi AI",
    locale: "en_IN",
    type: "website",
  },
  verification: {
    google: "3333cf77edafdc90",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
