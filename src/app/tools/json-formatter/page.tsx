"use client";

import { useState, useMemo } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { CopyButton } from "@/components/copy-button";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CodeIcon, Delete01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { formatJson, minifyJson, validateJson } from "@/lib/json-convert";

type Mode = "format" | "minify";

export default function JsonFormatterPage() {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [mode, setMode] = useState<Mode>("format");
    const [indent, setIndent] = useState(2);

    const validation = useMemo(() => {
        if (!input.trim()) return { valid: true };
        return validateJson(input);
    }, [input]);

    const handleInputChange = (value: string) => {
        setInput(value);
        if (!value.trim()) {
            setOutput("");
            return;
        }

        if (mode === "format") {
            const result = formatJson(value, indent);
            if (result.success) {
                setOutput(result.result);
            } else {
                setOutput("");
            }
        } else {
            const result = minifyJson(value);
            if (result.success) {
                setOutput(result.result);
            } else {
                setOutput("");
            }
        }
    };

    const handleModeChange = (newMode: Mode) => {
        setMode(newMode);
        if (input.trim()) {
            if (newMode === "format") {
                const result = formatJson(input, indent);
                if (result.success) setOutput(result.result);
            } else {
                const result = minifyJson(input);
                if (result.success) setOutput(result.result);
            }
        }
    };

    const handleClear = () => {
        setInput("");
        setOutput("");
    };

    const stats = useMemo(() => {
        if (!output) return null;
        return {
            chars: output.length,
            lines: output.split("\n").length,
            bytes: new Blob([output]).size,
        };
    }, [output]);

    return (
        <ToolLayout
            title="JSON Formatter"
            description="Format, minify, and validate JSON"
            icon={CodeIcon}
        >
            {/* Controls */}
            <div className="mb-6 flex flex-wrap items-center gap-4">
                <div className="flex gap-2">
                    <Button
                        variant={mode === "format" ? "default" : "outline"}
                        onClick={() => handleModeChange("format")}
                    >
                        Format
                    </Button>
                    <Button
                        variant={mode === "minify" ? "default" : "outline"}
                        onClick={() => handleModeChange("minify")}
                    >
                        Minify
                    </Button>
                </div>

                {mode === "format" && (
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Indent:</span>
                        {[2, 4].map((n) => (
                            <Button
                                key={n}
                                variant={indent === n ? "default" : "outline"}
                                size="sm"
                                onClick={() => {
                                    setIndent(n);
                                    if (input.trim()) {
                                        const result = formatJson(input, n);
                                        if (result.success) setOutput(result.result);
                                    }
                                }}
                            >
                                {n} spaces
                            </Button>
                        ))}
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
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">Input JSON</CardTitle>
                            {input && (
                                <Badge variant={validation.valid ? "default" : "destructive"}>
                                    {validation.valid ? "Valid" : "Invalid"}
                                </Badge>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Textarea
                            placeholder='{"key": "value"}'
                            value={input}
                            onChange={(e) => handleInputChange(e.target.value)}
                            className="min-h-[400px] font-mono text-sm"
                        />
                        {!validation.valid && validation.error && (
                            <p className="mt-2 text-sm text-destructive">{validation.error}</p>
                        )}
                    </CardContent>
                </Card>

                {/* Output */}
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <CardTitle className="text-sm font-medium">Output</CardTitle>
                                {stats && (
                                    <span className="text-xs text-muted-foreground">
                                        {stats.chars} chars • {stats.lines} lines • {stats.bytes} bytes
                                    </span>
                                )}
                            </div>
                            {output && <CopyButton text={output} label="Copy" />}
                        </div>
                    </CardHeader>
                    <CardContent>
                        {output ? (
                            <pre className="min-h-[400px] overflow-auto whitespace-pre-wrap rounded-lg border bg-muted/50 p-4 font-mono text-sm">
                                {output}
                            </pre>
                        ) : (
                            <div className="flex min-h-[400px] items-center justify-center rounded-lg border border-dashed text-muted-foreground">
                                <p>Formatted JSON will appear here</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </ToolLayout>
    );
}
