import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Password Generator",
  description:
    "Simple password generator built with React and Next.js. Generate secure passwords quickly in your browser.",
  keywords: [
    "password generator",
    "generate password",
    "secure password",
    "react password generator",
    "nextjs project",
    "javascript password tool"
  ],
  authors: [{ name: "Bruno" }],
  creator: "Bruno",

  openGraph: {
    title: "Password Generator",
    description:
      "Generate secure passwords instantly. Built with React and Next.js and deployed on Vercel.",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}