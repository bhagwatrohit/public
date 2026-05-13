import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rohit's Ironman 70.3 Fundraiser | Boulder, CO — June 13, 2026",
  description:
    "Rohit is racing Ironman 70.3 Boulder on June 13, 2026 and donating $100 for every mile he completes — up to $7,030 across swim, bike & run.",
  openGraph: {
    title: "Rohit's Ironman 70.3 Fundraiser",
    description: "$100 per mile. 70.3 miles. Boulder, Colorado.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
