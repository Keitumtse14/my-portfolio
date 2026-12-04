import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geist = localFont({
  src: "./Geist-VariableFont_wght.ttf",
});

export const metadata: Metadata = {
  title: "Keitumetse Modipa",
  description: "My portfolio website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geist.className} antialiased min-h-screen scroll-smooth scrollbar-track-accent container `}
      >
        {children}
      </body>
    </html>
  );
}
