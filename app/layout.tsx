import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HowToHackathon - Free Support for Student Hackathons",
  description:
    "HowToHackathon helps student hackathons raise sponsorships, build polished brands, and run world-class events at zero cost.",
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
