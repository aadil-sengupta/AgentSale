"use client";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight, Mic, TrendingUp, Sparkles, CheckCircle2, Zap, LayoutGrid, Users } from "lucide-react";
import { SignedIn, SignedOut } from "@daveyplate/better-auth-ui";
import { motion } from "framer-motion";

export default function Home() {
	return (
		<div className="relative w-full overflow-hidden bg-background">
            {/* Grid Background */}
            <div className="absolute inset-0 h-full w-full bg-background bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>

			<div className="relative pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pb-24">
				<motion.div
					initial={{ opacity: 0.0, y: 40 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{
						delay: 0.1,
						duration: 0.8,
						ease: "easeInOut",
					}}
					className="relative flex flex-col gap-6 items-center justify-center px-4 text-center max-w-4xl mx-auto"
				>
					<div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-4 font-mono">
						<span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
						AI-Powered Sales Companion
					</div>
					<h1 className="text-5xl md:text-8xl font-serif tracking-tight text-foreground pb-4 leading-[0.9]">
						Your Real-Time <br /> <span className="italic text-primary">Sales Superpower</span>
					</h1>
					<p className="text-xl md:text-2xl text-muted-foreground py-4 max-w-2xl mx-auto font-mono">
						Navigate every Google Meet call with confidence. Sync instantly to your CRM. Practice with AI to perfect your pitch.
					</p>
					
					<div className="flex flex-col sm:flex-row gap-4 pt-6 font-mono">
						<SignedOut>
							<Link href="/auth/sign-in">
								<Button size="lg" className="rounded-full h-12 px-8 text-base shadow-lg shadow-primary/20">
									Start Selling Better <ArrowRight className="ml-2 h-4 w-4" />
								</Button>
							</Link>
						</SignedOut>
						<SignedIn>
							<Link href="/dashboard">
								<Button size="lg" className="rounded-full h-12 px-8 text-base shadow-lg shadow-primary/20">
									Go to Dashboard <ArrowRight className="ml-2 h-4 w-4" />
								</Button>
							</Link>
						</SignedIn>
						<Link href="/practice">
							<Button size="lg" variant="outline" className="rounded-full h-12 px-8 text-base bg-background/50 backdrop-blur-sm border-white/10 hover:bg-white/5 transition-colors">
								<Mic className="mr-2 h-4 w-4" />
								Practice Mode
							</Button>
						</Link>
					</div>
				</motion.div>
			</div>

			{/* Feature Section */}
			<section className="container mx-auto max-w-6xl px-4 py-16 relative">
                <div className="grid gap-8 md:grid-cols-3">
					<Card className="group relative bg-card/40 backdrop-blur-md border-white/5 hover:border-primary/20 transition-all duration-300 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
						<CardHeader>
							<div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
								<Zap className="h-6 w-6" />
							</div>
							<CardTitle className="font-serif text-xl">Real-Time Guidance</CardTitle>
							<CardDescription className="font-mono">
								Live AI assistance directly in your Google Meet calls.
							</CardDescription>
						</CardHeader>
						<CardContent>
							<ul className="space-y-3 text-sm text-muted-foreground">
								<li className="flex items-center gap-3">
									<div className="h-1.5 w-1.5 rounded-full bg-primary" /> Instant objection handling
								</li>
								<li className="flex items-center gap-3">
									<div className="h-1.5 w-1.5 rounded-full bg-primary" /> Live talk-track suggestions
								</li>
								<li className="flex items-center gap-3">
									<div className="h-1.5 w-1.5 rounded-full bg-primary" /> Sentiment analysis
								</li>
							</ul>
						</CardContent>
					</Card>

					<Card className="group relative bg-card/40 backdrop-blur-md border-white/5 hover:border-primary/20 transition-all duration-300 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
						<CardHeader>
							<div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
								<LayoutGrid className="h-6 w-6" />
							</div>
							<CardTitle className="font-serif text-xl">Seamless CRM Sync</CardTitle>
							<CardDescription className="font-mono">
								Never worry about data entry again. We handle the admin work.
							</CardDescription>
						</CardHeader>
						<CardContent>
							<ul className="space-y-3 text-sm text-muted-foreground">
								<li className="flex items-center gap-3">
									<div className="h-1.5 w-1.5 rounded-full bg-primary" /> Auto-logging to HubSpot/Salesforce
								</li>
								<li className="flex items-center gap-3">
									<div className="h-1.5 w-1.5 rounded-full bg-primary" /> Automated follow-up emails
								</li>
								<li className="flex items-center gap-3">
									<div className="h-1.5 w-1.5 rounded-full bg-primary" /> Meeting summaries & next steps
								</li>
							</ul>
						</CardContent>
					</Card>

					<Card className="group relative bg-card/40 backdrop-blur-md border-white/5 hover:border-primary/20 transition-all duration-300 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
						<CardHeader>
							<div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
								<Users className="h-6 w-6" />
							</div>
							<CardTitle className="font-serif text-xl">AI Practice Partner</CardTitle>
							<CardDescription className="font-mono">
								Sharpen your skills before the next big meeting.
							</CardDescription>
						</CardHeader>
						<CardContent>
							<ul className="space-y-3 text-sm text-muted-foreground">
								<li className="flex items-center gap-3">
									<div className="h-1.5 w-1.5 rounded-full bg-primary" /> Realistic voice roleplay
								</li>
								<li className="flex items-center gap-3">
									<div className="h-1.5 w-1.5 rounded-full bg-primary" /> Custom scenario generation
								</li>
								<li className="flex items-center gap-3">
									<div className="h-1.5 w-1.5 rounded-full bg-primary" /> Detailed performance feedback
								</li>
							</ul>
						</CardContent>
					</Card>
				</div>
			</section>
		</div>
	);
}
