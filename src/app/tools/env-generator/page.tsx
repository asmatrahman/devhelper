"use client";

import { useState } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { CopyButton } from "@/components/copy-button";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { File01Icon, Add01Icon, Remove01Icon, ViewIcon, ViewOffIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

interface EnvVar { key: string; value: string; hidden: boolean; }

export default function EnvGeneratorPage() {
    const [vars, setVars] = useState<EnvVar[]>([{ key: "", value: "", hidden: false }]);
    const [prefix, setPrefix] = useState("");

    const addVar = () => setVars([...vars, { key: "", value: "", hidden: false }]);
    const removeVar = (index: number) => setVars(vars.filter((_, i) => i !== index));
    const updateVar = (index: number, field: "key" | "value" | "hidden", value: string | boolean) => {
        const newVars = [...vars];
        if (field === "hidden") newVars[index].hidden = value as boolean;
        else newVars[index][field] = value as string;
        setVars(newVars);
    };

    const generateOutput = (masked = false) => vars.filter((v) => v.key.trim()).map((v) => {
        const key = prefix ? `${prefix}_${v.key}` : v.key;
        const value = masked && v.hidden ? "********" : v.value;
        const needsQuotes = /[#\s"']/.test(value);
        return `${key}=${needsQuotes ? `"${value}"` : value}`;
    }).join("\n");

    const output = generateOutput();
    const maskedOutput = generateOutput(true);
    const handleClear = () => { setVars([{ key: "", value: "", hidden: false }]); setPrefix(""); };
    const loadExample = () => setVars([
        { key: "DATABASE_URL", value: "postgres://localhost:5432/mydb", hidden: true },
        { key: "API_KEY", value: "sk-1234567890abcdef", hidden: true },
        { key: "NODE_ENV", value: "development", hidden: false },
    ]);

    return (
        <ToolLayout title=".env Generator" description="Create environment variable files" icon={File01Icon}>
            <div className="grid gap-6 lg:grid-cols-2">
                <div className="space-y-4">
                    <Card>
                        <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-sm font-medium">Variables</CardTitle>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm" onClick={loadExample}>Example</Button>
                                    <Button variant="outline" size="sm" onClick={handleClear}>Clear</Button>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-muted-foreground">Prefix:</span>
                                <Input placeholder="NEXT_PUBLIC" value={prefix} onChange={(e) => setPrefix(e.target.value.toUpperCase())} className="w-40 font-mono" />
                            </div>
                            <div className="space-y-2">
                                {vars.map((envVar, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <Input placeholder="KEY" value={envVar.key} onChange={(e) => updateVar(index, "key", e.target.value.toUpperCase())} className="flex-1 font-mono" />
                                        <span className="text-muted-foreground">=</span>
                                        <Input type={envVar.hidden ? "password" : "text"} placeholder="value" value={envVar.value} onChange={(e) => updateVar(index, "value", e.target.value)} className="flex-1 font-mono" />
                                        <Button variant="ghost" size="icon" onClick={() => updateVar(index, "hidden", !envVar.hidden)}>
                                            <HugeiconsIcon icon={envVar.hidden ? ViewOffIcon : ViewIcon} className="size-4" />
                                        </Button>
                                        {vars.length > 1 && <Button variant="ghost" size="icon" onClick={() => removeVar(index)}><HugeiconsIcon icon={Remove01Icon} className="size-4" /></Button>}
                                    </div>
                                ))}
                            </div>
                            <Button variant="outline" onClick={addVar} className="w-full"><HugeiconsIcon icon={Add01Icon} className="size-4 mr-2" />Add Variable</Button>
                        </CardContent>
                    </Card>
                </div>
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">.env Output</CardTitle>
                            <CopyButton text={output} label="Copy" />
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {output ? <pre className="min-h-[200px] overflow-auto rounded-lg border bg-muted/50 p-4 font-mono text-sm">{output}</pre> :
                            <div className="flex min-h-[200px] items-center justify-center rounded-lg border border-dashed text-muted-foreground"><p>Add variables to generate .env</p></div>}
                        {output && <div><div className="flex items-center justify-between mb-2"><span className="text-sm text-muted-foreground">Masked (safe)</span><CopyButton text={maskedOutput} /></div>
                            <pre className="overflow-auto rounded-lg border bg-muted/30 p-4 font-mono text-sm text-muted-foreground">{maskedOutput}</pre></div>}
                    </CardContent>
                </Card>
            </div>
        </ToolLayout>
    );
}
