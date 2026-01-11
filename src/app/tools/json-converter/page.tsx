"use client";

import { useState, useMemo } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { CopyButton } from "@/components/copy-button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDataTransferHorizontalIcon, Delete01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { jsonToCsv, jsonToYaml, jsonToTypeScript, validateJson } from "@/lib/json-convert";

type OutputFormat = "csv" | "yaml" | "typescript";

export default function JsonConverterPage() {
    const [input, setInput] = useState("");
    const [format, setFormat] = useState<OutputFormat>("csv");
    const [interfaceName, setInterfaceName] = useState("Root");

    const validation = useMemo(() => {
        if (!input.trim()) return { valid: true };
        return validateJson(input);
    }, [input]);

    const output = useMemo(() => {
        if (!input.trim() || !validation.valid) return null;

        switch (format) {
            case "csv":
                return jsonToCsv(input);
            case "yaml":
                return jsonToYaml(input);
            case "typescript":
                return jsonToTypeScript(input, interfaceName);
        }
    }, [input, format, interfaceName, validation.valid]);

    const handleClear = () => {
        setInput("");
    };

    return (
        <ToolLayout
            title="JSON Converter"
            description="Convert JSON to CSV, YAML, or TypeScript"
            icon={ArrowDataTransferHorizontalIcon}
        >
            {/* Format Selector */}
            <div className="mb-6 flex flex-wrap items-center gap-4">
                <div className="flex gap-2">
                    <Button
                        variant={format === "csv" ? "default" : "outline"}
                        onClick={() => setFormat("csv")}
                    >
                        → CSV
                    </Button>
                    <Button
                        variant={format === "yaml" ? "default" : "outline"}
                        onClick={() => setFormat("yaml")}
                    >
                        → YAML
                    </Button>
                    <Button
                        variant={format === "typescript" ? "default" : "outline"}
                        onClick={() => setFormat("typescript")}
                    >
                        → TypeScript
                    </Button>
                </div>

                {format === "typescript" && (
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Interface name:</span>
                        <Input
                            value={interfaceName}
                            onChange={(e) => setInterfaceName(e.target.value || "Root")}
                            className="w-32"
                        />
                    </div>
                )}

                <Button variant="ghost" size="sm" onClick={handleClear} className="ml-auto">
                    <HugeiconsIcon icon={Delete01Icon} className="size-4" />
                    <span className="ml-1">Clear</span>
                </Button>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Input */}
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Input JSON</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Textarea
                            placeholder={
                                format === "csv"
                                    ? '[{"name": "John", "age": 30}]'
                                    : '{"key": "value"}'
                            }
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="min-h-[400px] font-mono text-sm"
                        />
                        {!validation.valid && validation.error && (
                            <p className="mt-2 text-sm text-destructive">{validation.error}</p>
                        )}
                        {format === "csv" && (
                            <p className="mt-2 text-xs text-muted-foreground">
                                For CSV conversion, input must be an array of objects
                            </p>
                        )}
                    </CardContent>
                </Card>

                {/* Output */}
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">
                                {format === "csv" && "CSV Output"}
                                {format === "yaml" && "YAML Output"}
                                {format === "typescript" && "TypeScript Interface"}
                            </CardTitle>
                            {output?.success && output.result && (
                                <CopyButton text={output.result} label="Copy" />
                            )}
                        </div>
                    </CardHeader>
                    <CardContent>
                        {output?.success && output.result ? (
                            <pre className="min-h-[400px] overflow-auto whitespace-pre-wrap rounded-lg border bg-muted/50 p-4 font-mono text-sm">
                                {output.result}
                            </pre>
                        ) : output?.error ? (
                            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
                                {output.error}
                            </div>
                        ) : (
                            <div className="flex min-h-[400px] items-center justify-center rounded-lg border border-dashed text-muted-foreground">
                                <p>Converted output will appear here</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </ToolLayout>
    );
}
