import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ASSETS } from "@/lib/constants";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">Personal Finance Risk Dashboard</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Analyze risk profiles and project returns for different asset classes.
          Visualize volatility and make informed investment decisions.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {Object.values(ASSETS).map((asset) => (
          <Card key={asset.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {asset.name}
              </CardTitle>
              <CardDescription>{asset.riskLevel} Risk</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                {asset.description}
              </p>
              <div className="flex flex-col gap-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Est. ROI</span>
                  <span className="font-medium text-emerald-500">
                    {Math.round(asset.minReturnRate * 100)}% - {Math.round(asset.maxReturnRate * 100)}%
                  </span>
                </div>
              </div>
              <Button asChild className="w-full">
                <Link href={`/${asset.id}`}>
                  View Dashboard <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
