import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers";
import Header from "@/components/header";

const instrumentSerif = Instrument_Serif({
	weight: "400",
	variable: "--font-serif",
	subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
	variable: "--font-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "AgentSale",
	description: "Your AI-Powered Sales Companion",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body
				className={`${instrumentSerif.variable} ${jetbrainsMono.variable} antialiased bg-background text-foreground font-mono`}
			>
				<Providers>
					<div className="flex flex-col min-h-screen">
						<Header />
						<main className="flex-1 pt-14">
							{children}
						</main>
					</div>
				</Providers>
			</body>
		</html>
	);
}
