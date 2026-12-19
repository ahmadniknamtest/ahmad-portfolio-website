import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Ahmad Niknam | Information Security & IT Systems Administrator",
  description:
    "Portfolio of Ahmad Niknam, Information Security and IT Systems Administrator at ASI Engineering. Over 10 years of experience in enterprise IT infrastructure, systems administration, networking, Microsoft Azure, Entra ID, IT governance, and PowerShell automation.",
  metadataBase: new URL("https://ahmadniknam.com"),
  keywords: [
    "Ahmad Niknam",
    "Information Security",
    "IT Systems Administrator",
    "Cybersecurity",
    "IT Governance",
    "Cloud Security",
    "Identity and Access Management",
    "Zero Trust",
    "Least Privilege",
    "Microsoft Azure",
    "Microsoft Entra ID",
    "Microsoft 365",
    "Azure RBAC",
    "Azure Key Vault",
    "Microsoft Defender",
    "Microsoft Intune",
    "PowerShell Automation",
    "Microsoft Graph",
    "AZ-104 Certified",
    "ASI Engineering",
    "Regina Saskatchewan"
  ],
  alternates: {
    canonical: "https://ahmadniknam.com"
  },
  verification: {
    google: "E8yU6l_An-5KhdPMWgvodlQxl6QrmfnhLCVkKMhgRCU"
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: ["/favicon.svg"]
  },
  openGraph: {
    title: "Ahmad Niknam | Information Security & IT Systems Administrator",
    description:
      "Information Security and IT Systems Administrator at ASI Engineering. Enterprise IT infrastructure, Microsoft Azure, Entra ID, IT governance, cloud security, and PowerShell automation.",
    url: "https://ahmadniknam.com",
    siteName: "Ahmad Niknam Portfolio",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Ahmad Niknam — Information Security and IT Systems Administrator"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmad Niknam | Information Security & IT Systems Administrator",
    description:
      "Information Security and IT Systems Administrator at ASI Engineering. Enterprise IT infrastructure, Microsoft Azure, Entra ID, IT governance, cloud security, and PowerShell automation.",
    images: ["/opengraph-image"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
