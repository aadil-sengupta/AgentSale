"use client";
import Link from "next/link";
import { ModeToggle } from "./mode-toggle";
import { UserButton, SignedIn, SignedOut } from "@daveyplate/better-auth-ui";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function Header() {
	const pathname = usePathname();
	const isDashboard = pathname?.startsWith("/dashboard") || pathname?.startsWith("/practice");

	const links = [
		{ to: "/", label: "Home" },
	] as const;

	return (
		<header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
			<div className="flex h-14 items-center justify-between px-6">
				<div className="flex items-center gap-6">
					<Link href="/" className="font-serif text-2xl tracking-tight font-medium">
						AgentSale
					</Link>
					{!isDashboard && (
						<nav className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
							{links.map(({ to, label }) => (
								<Link 
									key={to} 
									href={to}
									className={cn(
										"transition-colors hover:text-foreground",
										pathname === to && "text-foreground"
									)}
								>
									{label}
								</Link>
							))}
						</nav>
					)}
				</div>
				<div className="flex items-center gap-4">
					<SignedIn>
						<div className="h-8 flex items-center">
							<UserButton className="h-8 w-8 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm shadow-lg hover:bg-white/20 transition-all" />
						</div>
						{!isDashboard && (
							<Link href="/dashboard" className="text-sm font-medium hover:text-foreground transition-colors">
								Dashboard
							</Link>
						)}
					</SignedIn>
					<SignedOut>
						<Link 
							href="/auth/sign-in"
							className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
						>
							Sign In
						</Link>
						<Link 
							href="/auth/sign-up"
							className="text-sm font-medium bg-primary text-primary-foreground px-3 py-1.5 rounded-md hover:bg-primary/90 transition-colors"
						>
							Get Started
						</Link>
					</SignedOut>
					<div className="border-l border-border/40 pl-4">
						<ModeToggle />
					</div>
				</div>
			</div>
		</header>
	);
}
