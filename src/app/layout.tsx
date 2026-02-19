import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: {
        default: "Microsoft Defender Training | Security Operations Analyst",
        template: "%s | Defender Training",
    },
    description:
        "Interactive training platform for Microsoft Defender - Learn XDR, Sentinel, Defender for Endpoint, Cloud Security, and Threat Hunting.",
    keywords: [
        "Microsoft Defender",
        "Defender XDR",
        "Microsoft Sentinel",
        "Defender for Endpoint",
        "Defender for Cloud",
        "Security Operations",
        "SOC Analyst",
        "SC-200",
        "Training",
    ],
    authors: [{ name: "Maheshwar" }],
    openGraph: {
        type: "website",
        locale: "en_US",
        title: "Microsoft Defender Training | Security Operations Analyst",
        description:
            "Interactive training for Microsoft Defender XDR, Sentinel, and Threat Hunting.",
        siteName: "Defender Training",
    },
    twitter: {
        card: "summary_large_image",
        title: "Microsoft Defender Training",
        description:
            "Interactive training for Microsoft Defender XDR, Sentinel, and Threat Hunting.",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-950 text-gray-100 min-h-screen`}
            >
                {children}
            </body>
        </html>
    );
}
