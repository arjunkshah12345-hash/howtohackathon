import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HowToHackathon - Free Support for Student Hackathons",
  description: "Student-founded non-profit support for hackathon organizers. Sponsorships, branding, event planning, and sponsor support at zero cost.",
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
