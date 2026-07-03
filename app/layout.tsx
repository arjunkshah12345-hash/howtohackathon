import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HowToHackathon",
  description:
    "HowToHackathon helps student hackathon organizers raise sponsorships, build polished brands, and run world-class events at zero cost.",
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
