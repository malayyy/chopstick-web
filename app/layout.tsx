import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; // <--- YE LINE SABSE IMPORTANT HAI

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Chopstick Integration",
  description: "Zoho & Custom Engineering Agency",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}