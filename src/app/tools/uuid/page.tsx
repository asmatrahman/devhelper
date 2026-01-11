"use client";

import { useState, useCallback } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { CopyButton } from "@/components/copy-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GridIcon, RefreshIcon, Copy01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { generateUuid, generateBulkUuids, formatUuids } from "@/lib/uuid";

export default function UuidPage() {
    const [count, setCount] = useState(1);
    const [uuids, setUuids] = useState<string[]>([generateUuid()]);
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

    const handleGenerate = useCallback(() => {
        setUuids(generateBulkUuids(count));
    }, [count]);

    const handleCountChange = (value: string) => {
        const num = parseInt(value, 10);
        if (isNaN(num) || num < 1) {
            setCount(1);
        } else if (num > 100) {
            setCount(100);
        } else {
            setCount(num);
        }
    };

    const handleCopySingle = async (uuid: string, index: number) => {
        try {
            await navigator.clipboard.writeText(uuid);
            setCopiedIndex(index);
            setTimeout(() => setCopiedIndex(null), 2000);
        } catch {
            console.error("Failed to copy");
        }
    };

    return (
        <ToolLayout
            title="UUID Generator"
            description="Generate UUID v4 identifiers"
            icon={GridIcon}
        >
            {/* Controls */}
            <Card className="mb-6">
                <CardContent className="pt-6">
                    <div className="flex flex-wrap items-end gap-4">
                        <div className="flex-1 min-w-[120px]">
                            <label className="mb-2 block text-sm font-medium text-muted-foreground">
                                Count (1-100)
                            </label>
                            <Input
                                type="number"
                                min={1}
                                max={100}
                                value={count}
                                onChange={(e) => handleCountChange(e.target.value)}
                                className="w-full"
                            />
                        </div>
                        <Button onClick={handleGenerate} className="gap-2">
                            <HugeiconsIcon icon={RefreshIcon} className="size-4" />
                            Generate
                        </Button>
                        <CopyButton
                            text={formatUuids(uuids)}
                            label={`Copy All (${uuids.length})`}
                            variant="outline"
                        />
                    </div>
                </CardContent>
            </Card>

            {/* UUIDs List */}
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">
                        Generated UUIDs ({uuids.length})
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="max-h-[400px] overflow-auto space-y-2">
                        {uuids.map((uuid, index) => (
                            <div
                                key={`${uuid}-${index}`}
                                className="group flex items-center justify-between rounded-md border bg-muted/30 px-4 py-2 transition-colors hover:bg-muted/50"
                            >
                                <code className="font-mono text-sm">{uuid}</code>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => handleCopySingle(uuid, index)}
                                    className="opacity-0 transition-opacity group-hover:opacity-100"
                                >
                                    <HugeiconsIcon
                                        icon={Copy01Icon}
                                        className="size-4"
                                    />
                                    <span className="ml-1">
                                        {copiedIndex === index ? "Copied!" : "Copy"}
                                    </span>
                                </Button>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Info */}
            <div className="mt-6 text-center text-sm text-muted-foreground">
                <p>
                    Uses <code className="rounded bg-muted px-1">crypto.randomUUID()</code> for secure random generation.
                </p>
            </div>
        </ToolLayout>
    );
}
