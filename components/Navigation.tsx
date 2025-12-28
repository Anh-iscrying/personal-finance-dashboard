"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Wallet, TrendingUp, Bitcoin, PiggyBank } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
    { name: "Overview", href: "/", icon: LayoutDashboard },
    { name: "Savings", href: "/savings", icon: PiggyBank },
    { name: "Bonds", href: "/bonds", icon: Wallet },
    { name: "Index Funds", href: "/index-funds", icon: TrendingUp },
    { name: "Crypto", href: "/crypto", icon: Bitcoin },
];

export function Navigation() {
    const pathname = usePathname();

    return (
        <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-16 items-center px-4 md:px-8 max-w-7xl mx-auto">
                <div className="mr-8 hidden md:flex">
                    <Link href="/" className="mr-6 flex items-center space-x-2">
                        <LayoutDashboard className="h-6 w-6" />
                        <span className="hidden font-bold sm:inline-block">RiskDash</span>
                    </Link>
                </div>
                <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href;
                        return (
                            <Button
                                key={item.href}
                                variant={isActive ? "secondary" : "ghost"}
                                asChild
                                className={cn("justify-start", isActive && "bg-secondary")}
                            >
                                <Link href={item.href} className="flex items-center">
                                    <Icon className="mr-2 h-4 w-4" />
                                    {item.name}
                                </Link>
                            </Button>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}
