"use client";

import { useState, useMemo } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { CopyButton } from "@/components/copy-button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link01Icon, Delete01Icon, Add01Icon, Remove01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
    encodeUrl,
    decodeUrl,
    parseUrl,
    buildQueryString,
    parseQueryString,
} from "@/lib/url";

type Mode = "encode" | "decode" | "parse";

export default function UrlToolPage() {
    const [mode, setMode] = useState<Mode>("encode");
    const [input, setInput] = useState("");
    const [params, setParams] = useState<{ key: string; value: string }[]>([
        { key: "", value: "" },
    ]);

    const output = useMemo(() => {
        if (!input.trim()) return null;

        switch (mode) {
            case "encode":
                return { success: true, result: encodeUrl(input) };
            case "decode":
                return decodeUrl(input);
            case "parse":
                return parseUrl(input);
        }
    }, [input, mode]);

    const queryStringOutput = useMemo(() => {
        const validParams: Record<string, string> = {};
        params.forEach(({ key, value }) => {
            if (key.trim()) {
                validParams[key] = value;
            }
        });
        return buildQueryString(validParams);
    }, [params]);

    const handleModeChange = (newMode: Mode) => {
        setMode(newMode);
        setInput("");
    };

    const handleClear = () => {
        setInput("");
        setParams([{ key: "", value: "" }]);
    };

    const addParam = () => {
        setParams([...params, { key: "", value: "" }]);
    };

    const removeParam = (index: number) => {
        setParams(params.filter((_, i) => i !== index));
    };

    const updateParam = (index: number, field: "key" | "value", value: string) => {
        const newParams = [...params];
        newParams[index][field] = value;
        setParams(newParams);
    };

    const parseFromUrl = () => {
        if (!input.trim()) return;
        try {
            const url = new URL(input);
            const parsed = parseQueryString(url.search);
            const paramArray = Object.entries(parsed).map(([key, value]) => ({ key, value }));
            if (paramArray.length > 0) {
                setParams(paramArray);
            }
        } catch { }
    };

    return (
        <ToolLayout
            title="URL Tools"
            description="Encode, decode, and parse URLs"
            icon={Link01Icon}
        >
            {/* Mode Selector */}
            <div className="mb-6 flex flex-wrap items-center gap-4">
                <div className="flex gap-2">
                    <Button
                        variant={mode === "encode" ? "default" : "outline"}
                        onClick={() => handleModeChange("encode")}
                    >
                        Encode
                    </Button>
                    <Button
                        variant={mode === "decode" ? "default" : "outline"}
                        onClick={() => handleModeChange("decode")}
                    >
                        Decode
                    </Button>
                    <Button
                        variant={mode === "parse" ? "default" : "outline"}
                        onClick={() => handleModeChange("parse")}
                    >
                        Parse URL
                    </Button>
                </div>

                <Button variant="ghost" size="sm" onClick={handleClear} className="ml-auto">
                    <HugeiconsIcon icon={Delete01Icon} className="size-4" />
                    <span className="ml-1">Clear</span>
                </Button>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Input */}
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">
                            {mode === "encode" && "Text to Encode"}
                            {mode === "decode" && "URL-Encoded String"}
                            {mode === "parse" && "Full URL"}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Textarea
                            placeholder={
                                mode === "encode"
                                    ? "Hello World! Special chars: &, =, ?"
                                    : mode === "decode"
                                        ? "Hello%20World%21"
                                        : "https://example.com/path?key=value"
                            }
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            className="min-h-[150px] font-mono text-sm"
                        />
                        {mode === "parse" && input && (
                            <Button variant="outline" size="sm" className="mt-2" onClick={parseFromUrl}>
                                Extract Query Params
                            </Button>
                        )}
                    </CardContent>
                </Card>

                {/* Output */}
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">
                                {mode === "encode" && "Encoded Result"}
                                {mode === "decode" && "Decoded Result"}
                                {mode === "parse" && "Parsed Components"}
                            </CardTitle>
                            {output?.success && "result" in output && output.result && (
                                <CopyButton text={typeof output.result === "string" ? output.result : JSON.stringify(output.result, null, 2)} label="Copy" />
                            )}
                        </div>
                    </CardHeader>
                    <CardContent>
                        {output ? (
                            output.success ? (
                                mode === "parse" && "result" in output && typeof output.result === "object" ? (
                                    <div className="space-y-2">
                                        {Object.entries(output.result as unknown as Record<string, unknown>).map(([key, value]) => (
                                            <div key={key} className="flex items-center justify-between rounded-md border bg-muted/30 px-4 py-2">
                                                <span className="text-sm font-medium text-muted-foreground">{key}</span>
                                                <code className="font-mono text-sm">
                                                    {typeof value === "object" ? JSON.stringify(value) : String(value) || "(empty)"}
                                                </code>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <pre className="min-h-[150px] overflow-auto whitespace-pre-wrap break-all rounded-lg border bg-muted/50 p-4 font-mono text-sm">
                                        {"result" in output && typeof output.result === "string" ? output.result : ""}
                                    </pre>
                                )
                            ) : (
                                <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
                                    {"error" in output ? output.error : "Error processing input"}
                                </div>
                            )
                        ) : (
                            <div className="flex min-h-[150px] items-center justify-center rounded-lg border border-dashed text-muted-foreground">
                                <p>Result will appear here</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Query String Builder */}
            <Card className="mt-6">
                <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-sm font-medium">Query String Builder</CardTitle>
                        <Button variant="outline" size="sm" onClick={addParam}>
                            <HugeiconsIcon icon={Add01Icon} className="size-4" />
                            <span className="ml-1">Add Param</span>
                        </Button>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    {params.map((param, index) => (
                        <div key={index} className="flex items-center gap-2">
                            <Input
                                placeholder="key"
                                value={param.key}
                                onChange={(e) => updateParam(index, "key", e.target.value)}
                                className="flex-1 font-mono"
                            />
                            <span className="text-muted-foreground">=</span>
                            <Input
                                placeholder="value"
                                value={param.value}
                                onChange={(e) => updateParam(index, "value", e.target.value)}
                                className="flex-1 font-mono"
                            />
                            {params.length > 1 && (
                                <Button variant="ghost" size="icon" onClick={() => removeParam(index)}>
                                    <HugeiconsIcon icon={Remove01Icon} className="size-4" />
                                </Button>
                            )}
                        </div>
                    ))}

                    {queryStringOutput && (
                        <div className="flex items-center justify-between rounded-md border bg-muted/30 px-4 py-3">
                            <code className="font-mono text-sm">?{queryStringOutput}</code>
                            <CopyButton text={`?${queryStringOutput}`} />
                        </div>
                    )}
                </CardContent>
            </Card>
        </ToolLayout>
    );
}
