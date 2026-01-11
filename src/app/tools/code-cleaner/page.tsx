"use client";

import { useState, useMemo } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { CopyButton } from "@/components/copy-button";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SourceCodeIcon, Delete01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

interface CleanOptions {
    removeConsoleLog: boolean;
    removeComments: boolean;
    removeDebugger: boolean;
    removeEmptyLines: boolean;
    trimTrailingSpaces: boolean;
}

export default function CodeCleanerPage() {
    const [input, setInput] = useState("");
    const [options, setOptions] = useState<CleanOptions>({
        removeConsoleLog: true, removeComments: true, removeDebugger: true, removeEmptyLines: false, trimTrailingSpaces: true,
    });

    const output = useMemo(() => {
        if (!input.trim()) return "";
        let code = input;
        if (options.removeConsoleLog) code = code.replace(/console\.(log|error|warn|info|debug)\s*\([^)]*\);?\s*\n?/g, "");
        if (options.removeDebugger) code = code.replace(/\bdebugger\s*;?\s*\n?/g, "");
        if (options.removeComments) { code = code.replace(/\/\/.*$/gm, ""); code = code.replace(/\/\*[\s\S]*?\*\//g, ""); }
        if (options.trimTrailingSpaces) code = code.replace(/[ \t]+$/gm, "");
        if (options.removeEmptyLines) code = code.replace(/^\s*\n/gm, "");
        else code = code.replace(/\n{3,}/g, "\n\n");
        return code.trim();
    }, [input, options]);

    const stats = useMemo(() => {
        const originalChars = input.length, outputChars = output.length;
        return { charsRemoved: originalChars - outputChars, percentReduced: originalChars > 0 ? Math.round(((originalChars - outputChars) / originalChars) * 100) : 0 };
    }, [input, output]);

    const toggleOption = (key: keyof CleanOptions) => setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
    const loadExample = () => setInput(`// Comment\nfunction hello() {\n  console.log("Hello!");\n  debugger;\n  return 42;\n}`);

    return (
        <ToolLayout title="Code Cleaner" description="Remove console.log, comments, and debug statements" icon={SourceCodeIcon}>
            <Card className="mb-6">
                <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Cleaning Options</CardTitle></CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-2">
                        {(Object.keys(options) as (keyof CleanOptions)[]).map((key) => (
                            <Button key={key} variant={options[key] ? "default" : "outline"} size="sm" onClick={() => toggleOption(key)}>
                                {key.replace(/([A-Z])/g, " $1").replace("remove ", "").trim()}
                            </Button>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">Input Code</CardTitle>
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" onClick={loadExample}>Example</Button>
                                <Button variant="ghost" size="sm" onClick={() => setInput("")}><HugeiconsIcon icon={Delete01Icon} className="size-4" /></Button>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent><Textarea placeholder="Paste code..." value={input} onChange={(e) => setInput(e.target.value)} className="min-h-[350px] font-mono text-sm" /></CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <CardTitle className="text-sm font-medium">Cleaned</CardTitle>
                                {input && <Badge variant="secondary" className="bg-green-500/20 text-green-500">-{stats.percentReduced}%</Badge>}
                            </div>
                            {output && <CopyButton text={output} label="Copy" />}
                        </div>
                    </CardHeader>
                    <CardContent>
                        {output ? <pre className="min-h-[350px] overflow-auto rounded-lg border bg-muted/50 p-4 font-mono text-sm">{output}</pre> :
                            <div className="flex min-h-[350px] items-center justify-center rounded-lg border border-dashed text-muted-foreground"><p>Cleaned code here</p></div>}
                    </CardContent>
                </Card>
            </div>
        </ToolLayout>
    );
}
