"use client";

import { useState } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { CopyButton } from "@/components/copy-button";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDataTransferHorizontalIcon, Delete01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { convertCurl, parseCurl } from "@/lib/curl";

type OutputFormat = "fetch" | "axios";

export default function CurlConverterPage() {
    const [input, setInput] = useState("");
    const [format, setFormat] = useState<OutputFormat>("fetch");
    const [output, setOutput] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleInputChange = (value: string) => {
        setInput(value);
        if (value.trim()) {
            const result = convertCurl(value, format);
            if (result.success) {
                setOutput(result.result);
                setError(null);
            } else {
                setError(null);
                setOutput(null);
            }
        } else {
            setOutput(null);
            setError(null);
        }
    };

    const handleFormatChange = (newFormat: OutputFormat) => {
        setFormat(newFormat);
        if (input.trim()) {
            const result = convertCurl(input, newFormat);
            if (result.success) {
                setOutput(result.result);
            }
        }
    };

    const handleClear = () => {
        setInput("");
        setOutput(null);
        setError(null);
    };

    const parsed = input.trim() ? parseCurl(input) : null;

    const exampleCurl = `curl -X POST "https://api.example.com/users" \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer token123" \\
  -d '{"name": "John", "email": "john@example.com"}'`;

    return (
        <ToolLayout
            title="CURL → Fetch Converter"
            description="Convert curl commands to JavaScript fetch or axios"
            icon={ArrowDataTransferHorizontalIcon}
        >
            <div className="mb-6 flex flex-wrap items-center gap-4">
                <div className="flex gap-2">
                    <Button variant={format === "fetch" ? "default" : "outline"} onClick={() => handleFormatChange("fetch")}>→ fetch()</Button>
                    <Button variant={format === "axios" ? "default" : "outline"} onClick={() => handleFormatChange("axios")}>→ axios()</Button>
                </div>
                <Button variant="ghost" size="sm" onClick={handleClear} className="ml-auto">
                    <HugeiconsIcon icon={Delete01Icon} className="size-4" />
                    <span className="ml-1">Clear</span>
                </Button>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">curl Command</CardTitle>
                            <Button variant="ghost" size="sm" onClick={() => handleInputChange(exampleCurl)}>Load Example</Button>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Textarea placeholder="curl -X POST ..." value={input} onChange={(e) => handleInputChange(e.target.value)} className="min-h-[250px] font-mono text-sm" />
                        {parsed && (
                            <div className="rounded-lg border bg-muted/30 p-3 text-sm space-y-1">
                                <div className="flex gap-2"><span className="text-muted-foreground">Method:</span><code className="font-mono">{parsed.method}</code></div>
                                <div className="flex gap-2"><span className="text-muted-foreground">URL:</span><code className="font-mono truncate">{parsed.url}</code></div>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">{format === "fetch" ? "fetch()" : "axios()"} Output</CardTitle>
                            {output && <CopyButton text={output} label="Copy" />}
                        </div>
                    </CardHeader>
                    <CardContent>
                        {error ? (
                            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">{error}</div>
                        ) : output ? (
                            <pre className="min-h-[250px] overflow-auto whitespace-pre-wrap rounded-lg border bg-muted/50 p-4 font-mono text-sm">{output}</pre>
                        ) : (
                            <div className="flex min-h-[250px] items-center justify-center rounded-lg border border-dashed text-muted-foreground">
                                <p>JavaScript code will appear here</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </ToolLayout>
    );
}
