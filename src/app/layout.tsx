import type { Metadata } from "next";
import { Mukta_Malar } from "next/font/google";
import "./globals.css";

const mukta = Mukta_Malar({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-mukta" });

export const metadata: Metadata = {
  title: "Amy Foundation CRM",
  description: "Donor and sponsor relationship management for Amy Foundation",
  icons: { icon: "/amy-logo.jpg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={mukta.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
