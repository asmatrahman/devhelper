"use client";

import { useState, useEffect } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { CopyButton } from "@/components/copy-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock01Icon, RefreshIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
    getCurrentTimestamp,
    parseTimestamp,
    parseDate,
    formatForInput,
    type TimeUnit,
    type TimestampResult,
} from "@/lib/time";

export default function TimestampPage() {
    const [unit, setUnit] = useState<TimeUnit>("seconds");
    const initialTimestamp = getCurrentTimestamp();
    const [unixInput, setUnixInput] = useState(String(initialTimestamp.unix));
    const [dateInput, setDateInput] = useState(formatForInput(new Date(initialTimestamp.unixMs)));
    const [result, setResult] = useState<TimestampResult | null>(initialTimestamp);
    const [error, setError] = useState<string | null>(null);
    const [autoUpdate, setAutoUpdate] = useState(false);

    const handleNow = () => {
        const current = getCurrentTimestamp();
        setResult(current);
        setUnixInput(unit === "seconds" ? String(current.unix) : String(current.unixMs));
        setDateInput(formatForInput(new Date(current.unixMs)));
        setError(null);
    };

    // Auto-update current time
    useEffect(() => {
        if (!autoUpdate) return;
        const interval = setInterval(() => {
            const current = getCurrentTimestamp();
            setResult(current);
            setUnixInput(unit === "seconds" ? String(current.unix) : String(current.unixMs));
            setDateInput(formatForInput(new Date(current.unixMs)));
        }, 1000);
        return () => clearInterval(interval);
    }, [autoUpdate, unit]);

    const handleUnixChange = (value: string) => {
        setUnixInput(value);
        setAutoUpdate(false);
        if (!value.trim()) { setResult(null); setError(null); return; }
        const num = parseInt(value, 10);
        if (isNaN(num)) { setError("Invalid number"); setResult(null); return; }
        try {
            const parsed = parseTimestamp(num, unit);
            setResult(parsed);
            setDateInput(formatForInput(new Date(parsed.unixMs)));
            setError(null);
        } catch { setError("Invalid timestamp"); setResult(null); }
    };

    const handleDateChange = (value: string) => {
        setDateInput(value);
        setAutoUpdate(false);
        if (!value.trim()) { setResult(null); setError(null); return; }
        const parsed = parseDate(value);
        if (parsed) {
            setResult(parsed);
            setUnixInput(unit === "seconds" ? String(parsed.unix) : String(parsed.unixMs));
            setError(null);
        } else { setError("Invalid date"); setResult(null); }
    };

    const handleUnitChange = (newUnit: TimeUnit) => {
        setUnit(newUnit);
        if (result) setUnixInput(newUnit === "seconds" ? String(result.unix) : String(result.unixMs));
    };

    return (
        <ToolLayout title="Timestamp Converter" description="Convert between Unix timestamps and dates" icon={Clock01Icon}>
            <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">Unix Timestamp</CardTitle>
                            <div className="flex gap-1">
                                <Button variant={unit === "seconds" ? "default" : "outline"} size="sm" onClick={() => handleUnitChange("seconds")}>Seconds</Button>
                                <Button variant={unit === "milliseconds" ? "default" : "outline"} size="sm" onClick={() => handleUnitChange("milliseconds")}>Milliseconds</Button>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Input type="number" placeholder={unit === "seconds" ? "1704067200" : "1704067200000"} value={unixInput} onChange={(e) => handleUnixChange(e.target.value)} className="font-mono" />
                        <div className="flex gap-2">
                            <Button onClick={handleNow} variant="outline" className="flex-1"><HugeiconsIcon icon={RefreshIcon} className="mr-2 size-4" />Now</Button>
                            <Button variant={autoUpdate ? "default" : "outline"} onClick={() => setAutoUpdate(!autoUpdate)}>{autoUpdate ? "Stop" : "Live"}</Button>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Date & Time</CardTitle></CardHeader>
                    <CardContent><Input type="datetime-local" value={dateInput} onChange={(e) => handleDateChange(e.target.value)} className="font-mono" /></CardContent>
                </Card>
            </div>
            {error && <div className="mt-4 rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">{error}</div>}
            {result && (
                <Card className="mt-6">
                    <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Converted Values</CardTitle></CardHeader>
                    <CardContent>
                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="space-y-3">
                                <div className="flex items-center justify-between rounded-md border bg-muted/30 px-4 py-3"><div><p className="text-xs text-muted-foreground">Unix (seconds)</p><code className="font-mono text-sm">{result.unix}</code></div><CopyButton text={String(result.unix)} /></div>
                                <div className="flex items-center justify-between rounded-md border bg-muted/30 px-4 py-3"><div><p className="text-xs text-muted-foreground">Unix (milliseconds)</p><code className="font-mono text-sm">{result.unixMs}</code></div><CopyButton text={String(result.unixMs)} /></div>
                                <div className="flex items-center justify-between rounded-md border bg-muted/30 px-4 py-3"><div><p className="text-xs text-muted-foreground">ISO 8601</p><code className="font-mono text-sm">{result.iso}</code></div><CopyButton text={result.iso} /></div>
                            </div>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between rounded-md border bg-muted/30 px-4 py-3"><div><p className="text-xs text-muted-foreground">Local Time</p><code className="font-mono text-sm">{result.local}</code></div><CopyButton text={result.local} /></div>
                                <div className="flex items-center justify-between rounded-md border bg-muted/30 px-4 py-3"><div><p className="text-xs text-muted-foreground">UTC</p><code className="font-mono text-sm">{result.utc}</code></div><CopyButton text={result.utc} /></div>
                                <div className="flex items-center justify-between rounded-md border bg-muted/30 px-4 py-3"><div><p className="text-xs text-muted-foreground">Relative</p><code className="font-mono text-sm">{result.relative}</code></div><CopyButton text={result.relative} /></div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </ToolLayout>
    );
}
