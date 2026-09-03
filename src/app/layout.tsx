import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://adarsh-terminal.vercel.app"),
  title: {
    default: "Adarsh Singh — Software Engineering, Web & AI",
    template: "%s | Adarsh Singh",
  },
  description:
    "Adarsh Singh is a Computer Science Engineering student focused on software engineering, full-stack development, AI-powered applications, backend systems, and DSA.",
  keywords: [
    "Adarsh Singh",
    "07adarsh1",
    "Software Engineer",
    "Full-Stack Developer",
    "AI Engineer",
    "Terminal Portfolio",
    "SkillSnap",
    "Velora",
    "SoulNest",
    "SRM Institute of Science and Technology",
  ],
  authors: [{ name: "Adarsh Singh", url: "https://github.com/07adarsh1" }],
  creator: "Adarsh Singh",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://adarsh-terminal.vercel.app",
    title: "Adarsh Singh — Software Engineering, Web & AI",
    description:
      "Adarsh Singh is a Computer Science Engineering student focused on software engineering, full-stack development, AI-powered applications, backend systems, and DSA.",
    siteName: "ADARSH / TERMINAL",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ADARSH / TERMINAL — Interactive Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adarsh Singh — Software Engineering, Web & AI",
    description:
      "Adarsh Singh is a Computer Science Engineering student focused on software engineering, full-stack development, AI-powered applications, backend systems, and DSA.",
    images: ["/og-image.png"],
    creator: "@07adarsh1",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable} ${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#080808] text-[#F2F2F2] selection:bg-[#C8FF00] selection:text-[#080808]">
        {children}
      </body>
    </html>
  );
}
