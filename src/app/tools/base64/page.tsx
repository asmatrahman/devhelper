"use client";

import { useState } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { CopyButton } from "@/components/copy-button";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TextIcon, ArrowRight01Icon, ArrowLeft01Icon, Delete01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { encodeBase64, decodeBase64 } from "@/lib/base64";

type Mode = "encode" | "decode";

export default function Base64Page() {
    const [mode, setMode] = useState<Mode>("encode");
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");
    const [error, setError] = useState<string | null>(null);

    const handleInputChange = (value: string) => {
        setInput(value);
        // Auto-process on change
        if (!value.trim()) {
            setOutput("");
            setError(null);
            return;
        }

        if (mode === "encode") {
            const result = encodeBase64(value);
            if (result.success) {
                setOutput(result.result);
                setError(null);
            } else {
                setOutput("");
                setError(result.error || "Encoding failed");
            }
        } else {
            const result = decodeBase64(value);
            if (result.success) {
                setOutput(result.result);
                setError(null);
            } else {
                setOutput("");
                setError(result.error || "Decoding failed");
            }
        }
    };

    const handleSwap = () => {
        setMode(mode === "encode" ? "decode" : "encode");
        setInput(output);
        setOutput(input);
        setError(null);
    };

    const handleClear = () => {
        setInput("");
        setOutput("");
        setError(null);
    };

    return (
        <ToolLayout
            title="Base64 Tool"
            description="Encode and decode Base64 strings"
            icon={TextIcon}
        >
            {/* Mode Toggle */}
            <div className="mb-6 flex justify-center gap-2">
                <Button
                    variant={mode === "encode" ? "default" : "outline"}
                    onClick={() => {
                        setMode("encode");
                        setInput("");
                        setOutput("");
                        setError(null);
                    }}
                >
                    Encode
                </Button>
                <Button variant="ghost" size="icon" onClick={handleSwap} title="Swap input/output">
                    <HugeiconsIcon icon={mode === "encode" ? ArrowRight01Icon : ArrowLeft01Icon} className="size-4" />
                </Button>
                <Button
                    variant={mode === "decode" ? "default" : "outline"}
                    onClick={() => {
                        setMode("decode");
                        setInput("");
                        setOutput("");
                        setError(null);
                    }}
                >
                    Decode
                </Button>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Input */}
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">
                                {mode === "encode" ? "Plain Text" : "Base64 String"}
                            </CardTitle>
                            <Button variant="ghost" size="sm" onClick={handleClear}>
                                <HugeiconsIcon icon={Delete01Icon} className="size-4" />
                                <span className="ml-1">Clear</span>
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Textarea
                            placeholder={mode === "encode" ? "Enter text to encode..." : "Enter Base64 to decode..."}
                            value={input}
                            onChange={(e) => handleInputChange(e.target.value)}
                            className="min-h-[200px] font-mono text-sm"
                        />
                    </CardContent>
                </Card>

                {/* Output */}
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">
                                {mode === "encode" ? "Base64 Output" : "Decoded Text"}
                            </CardTitle>
                            {output && <CopyButton text={output} label="Copy" />}
                        </div>
                    </CardHeader>
                    <CardContent>
                        {error ? (
                            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
                                {error}
                            </div>
                        ) : output ? (
                            <pre className="min-h-[200px] overflow-auto whitespace-pre-wrap break-all rounded-lg border bg-muted/50 p-4 font-mono text-sm">
                                {output}
                            </pre>
                        ) : (
                            <div className="flex min-h-[200px] items-center justify-center rounded-lg border border-dashed text-muted-foreground">
                                <p>Output will appear here</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Info */}
            <div className="mt-6 text-center text-sm text-muted-foreground">
                <p>Supports UTF-8 encoding. Works entirely in your browser.</p>
            </div>
        </ToolLayout>
    );
}
