import type { Metadata } from "next";
import { Lora, DM_Sans } from "next/font/google";
import "./globals.css";

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Avernidos Pharmacy — Your Trusted Partner in Health and Wellness",
  description:
    "Avernidos Pharmacy brings you affordable, genuine medicines and quality healthcare products — backed by licensed pharmacists who care.",
  keywords: ["pharmacy", "medicines", "healthcare", "prescription", "wellness", "Avernidos"],
  openGraph: {
    title: "Avernidos Pharmacy",
    description: "Your Trusted Partner in Health and Wellness",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${lora.variable} ${dmSans.variable} overflow-x-hidden`}>
      <body className="overflow-x-hidden">{children}</body>
    </html>
  );
}