"use client";

import { useState, useMemo } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { CopyButton } from "@/components/copy-button";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock01Icon } from "@hugeicons/core-free-icons";
import {
    buildCronString,
    parseCronString,
    describeCron,
    cronPresets,
    validateCronPart,
    defaultCron,
    type CronParts,
} from "@/lib/cron";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function CronPage() {
    const [parts, setParts] = useState<CronParts>(defaultCron);
    const [customInput, setCustomInput] = useState("");

    const cronString = buildCronString(parts);
    const description = describeCron(parts);

    const updatePart = (key: keyof CronParts, value: string) => {
        setParts((prev) => ({ ...prev, [key]: value }));
    };

    const handlePreset = (preset: string) => {
        const parsed = parseCronString(preset);
        if (parsed) {
            setParts(parsed);
        }
    };

    const handleCustomParse = () => {
        const parsed = parseCronString(customInput);
        if (parsed) {
            setParts(parsed);
            setCustomInput("");
        }
    };

    const isValid = useMemo(() => {
        return (
            validateCronPart(parts.minute, "minute") &&
            validateCronPart(parts.hour, "hour") &&
            validateCronPart(parts.dayOfMonth, "dayOfMonth") &&
            validateCronPart(parts.month, "month") &&
            validateCronPart(parts.dayOfWeek, "dayOfWeek")
        );
    }, [parts]);

    return (
        <ToolLayout
            title="Cron Expression Builder"
            description="Build and understand cron expressions visually"
            icon={Clock01Icon}
        >
            <Card className="mb-6">
                <CardContent className="py-4">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-3">
                                <code className="rounded bg-primary/10 px-4 py-2 font-mono text-xl font-bold text-primary">
                                    {cronString}
                                </code>
                                <CopyButton text={cronString} label="Copy" />
                            </div>
                            <p className="mt-2 text-sm text-muted-foreground">{description}</p>
                        </div>
                        {!isValid && <Badge variant="destructive">Invalid</Badge>}
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-2">
                <div className="space-y-4">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Minute (0-59)</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Input value={parts.minute} onChange={(e) => updatePart("minute", e.target.value)} placeholder="*" className="font-mono" />
                            <div className="mt-2 flex flex-wrap gap-1">
                                <Button variant="outline" size="sm" onClick={() => updatePart("minute", "*")}>Every</Button>
                                <Button variant="outline" size="sm" onClick={() => updatePart("minute", "0")}>:00</Button>
                                <Button variant="outline" size="sm" onClick={() => updatePart("minute", "*/5")}>Every 5m</Button>
                                <Button variant="outline" size="sm" onClick={() => updatePart("minute", "*/15")}>Every 15m</Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Hour (0-23)</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Input value={parts.hour} onChange={(e) => updatePart("hour", e.target.value)} placeholder="*" className="font-mono" />
                            <div className="mt-2 flex flex-wrap gap-1">
                                <Button variant="outline" size="sm" onClick={() => updatePart("hour", "*")}>Every</Button>
                                <Button variant="outline" size="sm" onClick={() => updatePart("hour", "0")}>Midnight</Button>
                                <Button variant="outline" size="sm" onClick={() => updatePart("hour", "9")}>9 AM</Button>
                                <Button variant="outline" size="sm" onClick={() => updatePart("hour", "12")}>Noon</Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Day of Month (1-31)</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Input value={parts.dayOfMonth} onChange={(e) => updatePart("dayOfMonth", e.target.value)} placeholder="*" className="font-mono" />
                            <div className="mt-2 flex flex-wrap gap-1">
                                <Button variant="outline" size="sm" onClick={() => updatePart("dayOfMonth", "*")}>Every</Button>
                                <Button variant="outline" size="sm" onClick={() => updatePart("dayOfMonth", "1")}>1st</Button>
                                <Button variant="outline" size="sm" onClick={() => updatePart("dayOfMonth", "15")}>15th</Button>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Month (1-12)</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Input value={parts.month} onChange={(e) => updatePart("month", e.target.value)} placeholder="*" className="font-mono" />
                            <div className="mt-2 flex flex-wrap gap-1">
                                <Button variant="outline" size="sm" onClick={() => updatePart("month", "*")}>Every</Button>
                                {MONTHS.map((m, i) => (
                                    <Button key={m} variant="outline" size="sm" onClick={() => updatePart("month", String(i + 1))}>{m}</Button>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Day of Week (0-6)</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Input value={parts.dayOfWeek} onChange={(e) => updatePart("dayOfWeek", e.target.value)} placeholder="*" className="font-mono" />
                            <div className="mt-2 flex flex-wrap gap-1">
                                <Button variant="outline" size="sm" onClick={() => updatePart("dayOfWeek", "*")}>Every</Button>
                                {DAYS_OF_WEEK.map((d, i) => (
                                    <Button key={d} variant="outline" size="sm" onClick={() => updatePart("dayOfWeek", String(i))}>{d}</Button>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-4">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Common Presets</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-2">
                                {cronPresets.map((preset) => (
                                    <Button key={preset.value} variant="outline" className="justify-between" onClick={() => handlePreset(preset.value)}>
                                        <span>{preset.label}</span>
                                        <code className="font-mono text-xs text-muted-foreground">{preset.value}</code>
                                    </Button>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Parse Existing Cron</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <Input value={customInput} onChange={(e) => setCustomInput(e.target.value)} placeholder="Paste cron expression..." className="font-mono" />
                            <Button onClick={handleCustomParse} className="w-full">Parse & Load</Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </ToolLayout>
    );
}
