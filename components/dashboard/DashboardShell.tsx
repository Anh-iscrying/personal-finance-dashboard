"use client";

import { useState, useMemo } from "react";
import { AssetType, ASSETS } from "@/lib/constants";
import { calculateProjection, formatCurrency, DEFAULT_INITIAL_INVESTMENT, DEFAULT_MONTHLY_CONTRIBUTION } from "@/lib/calculations";
import { RiskIndicator } from "./RiskIndicator";
import { ProjectionControl } from "./ProjectionControl";
import { ReturnsChart } from "./ReturnsChart";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";

interface DashboardShellProps {
    assetType: AssetType;
}

export function DashboardShell({ assetType }: DashboardShellProps) {
    const [years, setYears] = useState(10);
    const [initialInvestment, setInitialInvestment] = useState(DEFAULT_INITIAL_INVESTMENT);
    const [monthlyContribution, setMonthlyContribution] = useState(DEFAULT_MONTHLY_CONTRIBUTION);

    const asset = ASSETS[assetType];

    const projectionData = useMemo(() => {
        return calculateProjection(assetType, years, initialInvestment, monthlyContribution);
    }, [assetType, years, initialInvestment, monthlyContribution]);

    const finalState = projectionData[projectionData.length - 1];
    const totalReturn = finalState.value - finalState.invested;
    const percentReturn = finalState.invested > 0 ? (totalReturn / finalState.invested) * 100 : 0;

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">{asset.name}</h1>
                    <p className="text-muted-foreground">{asset.description}</p>
                </div>
                <div className="flex flex-wrap items-center gap-4 bg-secondary/50 p-3 rounded-lg">
                    <div className="text-right">
                        <p className="text-xs text-muted-foreground">Total Invested</p>
                        <p className="text-lg font-semibold">{formatCurrency(finalState.invested)}</p>
                    </div>
                    <div className="h-8 w-px bg-border hidden sm:block" />
                    <div className="text-right">
                        <p className="text-xs text-muted-foreground">Total Value</p>
                        <p className="text-2xl font-bold">{formatCurrency(finalState.value)}</p>
                    </div>
                    <div className={`text-sm font-medium ml-2 ${totalReturn >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                        {totalReturn >= 0 ? '+' : ''}{percentReturn.toFixed(0)}%
                    </div>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-12">
                {/* Controls Column */}
                <div className="md:col-span-3 space-y-4">
                    <Card>
                        <CardContent className="pt-6 space-y-4">
                            <div className="grid w-full items-center gap-1.5">
                                <Label htmlFor="initial">Initial Investment</Label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
                                    <Input
                                        id="initial"
                                        type="number"
                                        className="pl-7"
                                        value={initialInvestment}
                                        onChange={(e) => setInitialInvestment(Number(e.target.value))}
                                    />
                                </div>
                            </div>
                            <div className="grid w-full items-center gap-1.5">
                                <Label htmlFor="monthly">Monthly Contribution</Label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
                                    <Input
                                        id="monthly"
                                        type="number"
                                        className="pl-7"
                                        value={monthlyContribution}
                                        onChange={(e) => setMonthlyContribution(Number(e.target.value))}
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <RiskIndicator asset={asset} />
                    <ProjectionControl years={years} setYears={setYears} />
                </div>

                {/* Chart Column */}
                <div className="md:col-span-9">
                    <ReturnsChart data={projectionData} />
                </div>
            </div>
        </div>
    );
}
