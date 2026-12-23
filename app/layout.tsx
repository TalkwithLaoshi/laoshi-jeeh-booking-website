
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Laoshi Jeeh | Private ESL Booking",
  description: "Book personalized private English lessons with Laoshi Jeeh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
