"use client";

import { Slider } from "@/components/ui/slider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock } from "lucide-react";

interface ProjectionControlProps {
    years: number;
    setYears: (value: number) => void;
}

export function ProjectionControl({ years, setYears }: ProjectionControlProps) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Time Horizon</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold mb-2">{years} Years</div>
                <Slider
                    defaultValue={[years]}
                    max={30}
                    min={1}
                    step={1}
                    value={[years]}
                    onValueChange={(vals) => setYears(vals[0])}
                    className="py-4"
                    aria-label="Time Horizon Slider"
                />
                <p className="text-xs text-muted-foreground">
                    Adjust the slider to see projected returns over time.
                </p>
            </CardContent>
        </Card>
    );
}
