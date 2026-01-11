"use client";

import { useState, useMemo } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ComputerIcon, Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { searchStatuses, getCategoryColor, getCategoryLabel, type HttpStatus } from "@/lib/http-status";

export default function HttpStatusPage() {
    const [search, setSearch] = useState("");
    const filteredStatuses = useMemo(() => searchStatuses(search), [search]);

    const groupedStatuses = useMemo(() => {
        const groups: Record<string, HttpStatus[]> = { info: [], success: [], redirect: [], client: [], server: [] };
        filteredStatuses.forEach((s) => { groups[s.category].push(s); });
        return groups;
    }, [filteredStatuses]);

    return (
        <ToolLayout title="HTTP Status Explorer" description="Search and understand HTTP status codes" icon={ComputerIcon}>
            <div className="relative mb-6 max-w-md">
                <HugeiconsIcon icon={Search01Icon} className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
                <Input type="text" placeholder="Search by code or name..." value={search} onChange={(e) => setSearch(e.target.value)} className="h-12 pl-10 text-base" />
            </div>

            <div className="mb-6 flex flex-wrap gap-2">
                {(["info", "success", "redirect", "client", "server"] as const).map((cat) => (
                    <Badge key={cat} variant="secondary" style={{ backgroundColor: `${getCategoryColor(cat)}20`, color: getCategoryColor(cat) }}>
                        {getCategoryLabel(cat)} ({groupedStatuses[cat].length})
                    </Badge>
                ))}
            </div>

            <div className="space-y-6">
                {(["info", "success", "redirect", "client", "server"] as const).map((category) => {
                    const statuses = groupedStatuses[category];
                    if (statuses.length === 0) return null;
                    return (
                        <div key={category}>
                            <h2 className="mb-3 text-lg font-semibold" style={{ color: getCategoryColor(category) }}>
                                {getCategoryLabel(category)} ({category === "info" ? "1xx" : category === "success" ? "2xx" : category === "redirect" ? "3xx" : category === "client" ? "4xx" : "5xx"})
                            </h2>
                            <div className="grid gap-2">
                                {statuses.map((status) => (
                                    <Card key={status.code} className="overflow-hidden">
                                        <div className="flex items-start gap-4 p-4">
                                            <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-md font-mono text-lg font-bold" style={{ backgroundColor: `${getCategoryColor(status.category)}20`, color: getCategoryColor(status.category) }}>
                                                {status.code}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="font-medium">{status.name}</h3>
                                                <p className="text-sm text-muted-foreground">{status.description}</p>
                                            </div>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </ToolLayout>
    );
}
