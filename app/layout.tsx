import type { Metadata } from "next";
import { Inter, Alex_Brush } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/dom/SmoothScroll";
import Sidebar from "@/components/dom/Sidebar";
import Navbar from "@/components/dom/Navbar";
import ScrollIndicator from "@/components/dom/ScrollIndicator";
import Grain from "@/components/dom/Grain";
import CustomCursor from "@/components/ui/CustomCursor";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-signature"
});

export const metadata: Metadata = {
  title: "Lalitha Velagapudi | AI HealthTech Founder",
  description: "Co-Founder & COO @ Neuralyn. AI/ML Engineer building predictive healthcare systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${alexBrush.variable} antialiased overflow-x-hidden`}>
        <Grain />
        <CustomCursor />
        <Navbar />
        <Sidebar />
        <ScrollIndicator />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
