"use client";

import { useState, useMemo } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar01Icon, Add01Icon, Remove01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

type Unit = "days" | "weeks" | "months" | "years";
type Operation = "add" | "subtract";

export default function DateCalculatorPage() {
    const [date1, setDate1] = useState("");
    const [date2, setDate2] = useState("");
    const [baseDate, setBaseDate] = useState(new Date().toISOString().split("T")[0]);
    const [amount, setAmount] = useState(7);
    const [unit, setUnit] = useState<Unit>("days");
    const [operation, setOperation] = useState<Operation>("add");

    const difference = useMemo(() => {
        if (!date1 || !date2) return null;
        const d1 = new Date(date1), d2 = new Date(date2);
        if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return null;
        const diffMs = Math.abs(d2.getTime() - d1.getTime());
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        return { days: diffDays, weeks: Math.floor(diffDays / 7), months: Math.floor(diffDays / 30.44), years: Math.floor(diffDays / 365.25) };
    }, [date1, date2]);

    const calculatedDate = useMemo(() => {
        if (!baseDate || !amount) return null;
        const date = new Date(baseDate);
        if (isNaN(date.getTime())) return null;
        const mult = operation === "subtract" ? -1 : 1;
        if (unit === "days") date.setDate(date.getDate() + amount * mult);
        else if (unit === "weeks") date.setDate(date.getDate() + amount * 7 * mult);
        else if (unit === "months") date.setMonth(date.getMonth() + amount * mult);
        else if (unit === "years") date.setFullYear(date.getFullYear() + amount * mult);
        return date;
    }, [baseDate, amount, unit, operation]);

    const setToday = (setter: (v: string) => void) => setter(new Date().toISOString().split("T")[0]);

    return (
        <ToolLayout title="Date Calculator" description="Calculate differences and add/subtract time" icon={Calendar01Icon}>
            <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Date Difference</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <div className="flex items-center gap-2">
                                <Input type="date" value={date1} onChange={(e) => setDate1(e.target.value)} className="flex-1" />
                                <Button variant="outline" size="sm" onClick={() => setToday(setDate1)}>Today</Button>
                            </div>
                            <div className="text-center text-muted-foreground">to</div>
                            <div className="flex items-center gap-2">
                                <Input type="date" value={date2} onChange={(e) => setDate2(e.target.value)} className="flex-1" />
                                <Button variant="outline" size="sm" onClick={() => setToday(setDate2)}>Today</Button>
                            </div>
                        </div>
                        {difference && (
                            <div className="grid grid-cols-2 gap-2">
                                {(["days", "weeks", "months", "years"] as const).map((u) => (
                                    <div key={u} className="rounded-md border bg-muted/30 px-4 py-3 text-center">
                                        <div className="text-2xl font-bold text-primary">{difference[u]}</div>
                                        <div className="text-xs text-muted-foreground">{u}</div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Add / Subtract Time</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center gap-2">
                            <Input type="date" value={baseDate} onChange={(e) => setBaseDate(e.target.value)} className="flex-1" />
                            <Button variant="outline" size="sm" onClick={() => setToday(setBaseDate)}>Today</Button>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant={operation === "add" ? "default" : "outline"} size="sm" onClick={() => setOperation("add")}>
                                <HugeiconsIcon icon={Add01Icon} className="size-4 mr-1" />Add
                            </Button>
                            <Button variant={operation === "subtract" ? "default" : "outline"} size="sm" onClick={() => setOperation("subtract")}>
                                <HugeiconsIcon icon={Remove01Icon} className="size-4 mr-1" />Subtract
                            </Button>
                        </div>
                        <div className="flex items-center gap-2">
                            <Input type="number" value={amount} onChange={(e) => setAmount(parseInt(e.target.value) || 0)} className="w-24" />
                            <div className="flex flex-wrap gap-1">
                                {(["days", "weeks", "months", "years"] as const).map((u) => (
                                    <Button key={u} variant={unit === u ? "default" : "outline"} size="sm" onClick={() => setUnit(u)}>{u}</Button>
                                ))}
                            </div>
                        </div>
                        {calculatedDate && (
                            <div className="rounded-lg border bg-primary/10 p-4 text-center">
                                <div className="text-sm text-muted-foreground mb-1">Result</div>
                                <div className="text-xl font-bold text-primary">{calculatedDate.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</div>
                                <div className="text-sm text-muted-foreground mt-1">{calculatedDate.toISOString().split("T")[0]}</div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </ToolLayout>
    );
}
