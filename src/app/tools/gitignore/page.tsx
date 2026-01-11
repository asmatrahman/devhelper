"use client";

import { useState } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { CopyButton } from "@/components/copy-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GitBranchIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { gitignorePresets, generateGitignore, getCategories } from "@/lib/gitignore";

export default function GitignorePage() {
    const [selected, setSelected] = useState<Set<string>>(new Set(["Node.js", "Next.js", "Environment", "VS Code", "macOS"]));
    const categories = getCategories();

    const togglePreset = (name: string) => {
        const newSelected = new Set(selected);
        if (newSelected.has(name)) newSelected.delete(name);
        else newSelected.add(name);
        setSelected(newSelected);
    };

    const selectCategory = (category: string) => {
        const newSelected = new Set(selected);
        const categoryPresets = gitignorePresets.filter((p) => p.category === category);
        const allSelected = categoryPresets.every((p) => selected.has(p.name));
        categoryPresets.forEach((p) => allSelected ? newSelected.delete(p.name) : newSelected.add(p.name));
        setSelected(newSelected);
    };

    const output = generateGitignore(Array.from(selected));

    return (
        <ToolLayout title=".gitignore Generator" description="Generate .gitignore with presets" icon={GitBranchIcon}>
            <div className="grid gap-6 lg:grid-cols-2">
                <div className="space-y-4">
                    <Card>
                        <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-sm font-medium">Select Presets</CardTitle>
                                <Badge variant="secondary">{selected.size} selected</Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {categories.map((category) => {
                                const categoryPresets = gitignorePresets.filter((p) => p.category === category);
                                const allSelected = categoryPresets.every((p) => selected.has(p.name));
                                const someSelected = categoryPresets.some((p) => selected.has(p.name));
                                return (
                                    <div key={category}>
                                        <button onClick={() => selectCategory(category)} className="mb-2 text-sm font-medium text-muted-foreground hover:text-foreground flex items-center gap-2">
                                            <span className={`size-3 rounded-sm border ${allSelected ? "bg-primary border-primary" : someSelected ? "bg-primary/50 border-primary" : "border-muted-foreground"}`} />
                                            {category}
                                        </button>
                                        <div className="flex flex-wrap gap-2">
                                            {categoryPresets.map((preset) => (
                                                <Button key={preset.name} variant={selected.has(preset.name) ? "default" : "outline"} size="sm" onClick={() => togglePreset(preset.name)}>{preset.name}</Button>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                            <Button variant="ghost" onClick={() => setSelected(new Set())} className="w-full mt-4">Clear All</Button>
                        </CardContent>
                    </Card>
                </div>
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">.gitignore</CardTitle>
                            {output && <CopyButton text={output} label="Copy" />}
                        </div>
                    </CardHeader>
                    <CardContent>
                        {output ? <pre className="max-h-[500px] overflow-auto rounded-lg border bg-muted/50 p-4 font-mono text-sm">{output}</pre> :
                            <div className="flex min-h-[300px] items-center justify-center rounded-lg border border-dashed text-muted-foreground">
                                <div className="text-center"><HugeiconsIcon icon={GitBranchIcon} className="mx-auto mb-4 size-12 opacity-50" /><p>Select presets</p></div>
                            </div>}
                    </CardContent>
                </Card>
            </div>
        </ToolLayout>
    );
}
