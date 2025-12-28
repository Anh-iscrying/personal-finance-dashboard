import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AssetData } from "@/lib/constants";
import { ShieldAlert, TrendingUp, Activity } from "lucide-react";

interface RiskIndicatorProps {
    asset: AssetData;
}

export function RiskIndicator({ asset }: RiskIndicatorProps) {
    const getRiskColor = (level: string) => {
        switch (level) {
            case 'Low': return 'text-emerald-500';
            case 'Medium': return 'text-amber-500';
            case 'High': return 'text-orange-500';
            case 'Extreme': return 'text-red-500';
            default: return 'text-muted-foreground';
        }
    };

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Risk Profile</CardTitle>
                <ShieldAlert className={`h-4 w-4 ${getRiskColor(asset.riskLevel)}`} />
            </CardHeader>
            <CardContent>
                <div className={`text-2xl font-bold ${getRiskColor(asset.riskLevel)}`}>
                    {asset.riskLevel}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                    {asset.name} Risk Assessment
                </p>

                <div className="mt-4 space-y-2">
                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center text-muted-foreground">
                            <Activity className="h-4 w-4 mr-2" />
                            Volatility
                        </div>
                        <span className="font-medium">{asset.volatility}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center text-muted-foreground">
                            <TrendingUp className="h-4 w-4 mr-2" />
                            Exp. Return
                        </div>
                        <span className="font-medium">
                            {(asset.minReturnRate * 100).toFixed(1)}% - {(asset.maxReturnRate * 100).toFixed(1)}%
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
