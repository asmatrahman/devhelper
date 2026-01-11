"use client";

import { useState, useMemo } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GitCompareIcon, Delete01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { diffJson, formatDiffValue } from "@/lib/json-diff";

export default function JsonDiffPage() {
    const [json1, setJson1] = useState("");
    const [json2, setJson2] = useState("");

    const result = useMemo(() => {
        if (!json1.trim() || !json2.trim()) return null;
        return diffJson(json1, json2);
    }, [json1, json2]);

    const handleClear = () => { setJson1(""); setJson2(""); };
    const handleSwap = () => { setJson1(json2); setJson2(json1); };
    const loadExample = () => {
        setJson1(JSON.stringify({ name: "John", age: 30, city: "NYC" }, null, 2));
        setJson2(JSON.stringify({ name: "John", age: 31, country: "USA" }, null, 2));
    };

    return (
        <ToolLayout title="JSON Diff Tool" description="Compare two JSON objects" icon={GitCompareIcon}>
            <div className="mb-6 flex flex-wrap items-center gap-4">
                <Button variant="outline" onClick={loadExample}>Load Example</Button>
                <Button variant="outline" onClick={handleSwap}>Swap</Button>
                <Button variant="ghost" size="sm" onClick={handleClear} className="ml-auto">
                    <HugeiconsIcon icon={Delete01Icon} className="size-4" /><span className="ml-1">Clear</span>
                </Button>
            </div>

            <div className="grid gap-6 lg:grid-cols-2 mb-6">
                <Card>
                    <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Original JSON</CardTitle></CardHeader>
                    <CardContent><Textarea placeholder='{"key": "value"}' value={json1} onChange={(e) => setJson1(e.target.value)} className="min-h-[200px] font-mono text-sm" /></CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Modified JSON</CardTitle></CardHeader>
                    <CardContent><Textarea placeholder='{"key": "newValue"}' value={json2} onChange={(e) => setJson2(e.target.value)} className="min-h-[200px] font-mono text-sm" /></CardContent>
                </Card>
            </div>

            {result && (
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">Differences</CardTitle>
                            <div className="flex gap-2">
                                <Badge variant="secondary" className="bg-green-500/20 text-green-500">+{result.summary.added} added</Badge>
                                <Badge variant="secondary" className="bg-red-500/20 text-red-500">-{result.summary.removed} removed</Badge>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {!result.success ? (
                            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">{result.error}</div>
                        ) : result.changes.filter(c => c.type !== "unchanged").length === 0 ? (
                            <div className="rounded-lg border bg-green-500/10 p-4 text-sm text-green-500">✓ Both JSON objects are identical</div>
                        ) : (
                            <div className="space-y-2 max-h-[400px] overflow-auto">
                                {result.changes.filter((c) => c.type !== "unchanged").map((change, index) => (
                                    <div key={index} className={`rounded-md border px-4 py-2 font-mono text-sm ${change.type === "added" ? "border-green-500/50 bg-green-500/10" : "border-red-500/50 bg-red-500/10"}`}>
                                        <span className={change.type === "added" ? "text-green-500" : "text-red-500"}>{change.type === "added" ? "+" : "-"}</span>{" "}
                                        <span className="text-muted-foreground">{change.path || "(root)"}</span>: <span>{formatDiffValue(change.type === "added" ? change.newValue : change.oldValue)}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}
        </ToolLayout>
    );
}
