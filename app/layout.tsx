import type { Metadata } from "next";
import { Montserrat } from "next/font/google"; // 1. Import Montserrat
import "./globals.css";

// 2. Configure the font settings
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"], // Include the weights you use
  display: "swap",
});

export const metadata: Metadata = {
  title: "MyGradesTrack - Welcome",
  description: "Track your grades and GPA effortlessly.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      {/* 3. Apply the font class to the body */}
      <body className={montserrat.className}>{children}</body>
    </html>
  );
}