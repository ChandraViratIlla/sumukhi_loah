import type { Metadata } from "next";
import "./globals.css";
import "../package/index.css";
import { AuthProvider } from "@/components/AuthContext";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://loah.in'),
  title: {
    default: "Loah — AI, Agents & Tech by Sumukhi kalimireddy",
    template: "%s | Loah",
  },
  description: "Loah is a platform that posts about AI, agents, AI/ML, tech content, web development, and all other stuff in the own words and experiences of Sumukhi kalimireddy.",
  keywords: [
    "Sumukhi kalimireddy",
    "Hanish",
    "Loah",
    "AI",
    "AI Agents",
    "AIML",
    "Tech Content",
    "Web Development",
    "Software Engineering",
    "Software Development",
    "Sumukhi kalimireddy Blog"
  ],
  authors: [{ name: "Sumukhi kalimireddy", url: "https://loah.in" }],
  creator: "Sumukhi kalimireddy",
  publisher: "Sumukhi kalimireddy",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Loah",
    title: "Loah — AI, Agents & Tech by Sumukhi kalimireddy",
    description: "Personal experiences and insights into AI, Agents, and modern web technologies by Sumukhi kalimireddy.",
    images: [
      {
        url: "/og-image.png", // Ensure this exists or fallback to a default
        width: 1200,
        height: 630,
        alt: "Loah — Sumukhi kalimireddy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Loah — AI, Agents & Tech by Sumukhi kalimireddy",
    description: "Insights into AI and the future of tech by Sumukhi kalimireddy.",
    creator: "@hanish_963", // Replace with actual handle if available
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Sumukhi kalimireddy",
  "url": "https://loah.in",
  "jobTitle": "Software Developer & Tech Writer",
  "description": "Developer and creator of Loah, writing about AI, agents, and web development.",
  "sameAs": [
    // Add social links here if known, e.g. linkedin, github, twitter
    "https://github.com/hanish-j",
  ]
};


import Script from "next/script";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-white text-navy-950 font-sans antialiased">
        <Script id="excalidraw-config" strategy="beforeInteractive">
          {`window.EXCALIDRAW_ASSET_PATH = "/";`}
        </Script>
        <AuthProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
