import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { site } from "./data/data";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// One title and one description everywhere: <title>, meta, Open Graph, Twitter, and JSON-LD.
export const metadata: Metadata = {
	metadataBase: new URL(site.url),
	title: site.title,
	description: site.description,
	authors: [{ name: site.name, url: site.url }],
	alternates: { canonical: "/" },
	openGraph: {
		type: "profile",
		url: "/",
		siteName: site.name,
		title: site.title,
		description: site.description,
		locale: "en_US",
		images: [
			{
				url: site.headshot.src,
				width: site.headshot.width,
				height: site.headshot.height,
				alt: site.headshot.alt,
				type: "image/jpeg",
			},
		],
	},
	twitter: {
		card: "summary",
		title: site.title,
		description: site.description,
		images: [site.headshot.src],
	},
	robots: {
		index: true,
		follow: true,
		"max-snippet": -1,
		"max-image-preview": "large",
		"max-video-preview": -1,
		googleBot: {
			index: true,
			follow: true,
			"max-snippet": -1,
			"max-image-preview": "large",
			"max-video-preview": -1,
		},
	},
};

export const viewport: Viewport = {
	themeColor: "#121212",
	colorScheme: "dark",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body className={inter.className}>{children}</body>
		</html>
	);
}
