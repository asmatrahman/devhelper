"use client";

import { useState, useMemo } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { CopyButton } from "@/components/copy-button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TextAlignLeftIcon, Delete01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { testRegex, type RegexFlags, defaultFlags } from "@/lib/regex";

export default function RegexPage() {
    const [pattern, setPattern] = useState("");
    const [testString, setTestString] = useState("");
    const [flags, setFlags] = useState<RegexFlags>(defaultFlags);

    const result = useMemo(() => {
        return testRegex(pattern, testString, flags);
    }, [pattern, testString, flags]);

    const toggleFlag = (flag: keyof RegexFlags) => {
        setFlags((prev) => ({ ...prev, [flag]: !prev[flag] }));
    };

    const handleClear = () => {
        setPattern("");
        setTestString("");
        setFlags(defaultFlags);
    };

    // Highlight matches in test string
    const highlightedText = useMemo(() => {
        if (!result.success || result.matches.length === 0 || !testString) {
            return null;
        }

        const parts: { text: string; isMatch: boolean }[] = [];
        let lastIndex = 0;

        // Sort matches by index
        const sortedMatches = [...result.matches].sort((a, b) => a.index - b.index);

        for (const match of sortedMatches) {
            // Add text before match
            if (match.index > lastIndex) {
                parts.push({
                    text: testString.slice(lastIndex, match.index),
                    isMatch: false,
                });
            }
            // Add match
            parts.push({
                text: match.match,
                isMatch: true,
            });
            lastIndex = match.index + match.length;
        }

        // Add remaining text
        if (lastIndex < testString.length) {
            parts.push({
                text: testString.slice(lastIndex),
                isMatch: false,
            });
        }

        return parts;
    }, [result, testString]);

    return (
        <ToolLayout
            title="Regex Tester"
            description="Test regular expressions with match highlighting"
            icon={TextAlignLeftIcon}
        >
            {/* Pattern Input */}
            <Card className="mb-6">
                <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-sm font-medium">Pattern</CardTitle>
                        <Button variant="ghost" size="sm" onClick={handleClear}>
                            <HugeiconsIcon icon={Delete01Icon} className="size-4" />
                            <span className="ml-1">Clear</span>
                        </Button>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-2">
                        <span className="text-lg text-muted-foreground">/</span>
                        <Input
                            placeholder="Enter regex pattern..."
                            value={pattern}
                            onChange={(e) => setPattern(e.target.value)}
                            className="flex-1 font-mono"
                        />
                        <span className="text-lg text-muted-foreground">/</span>
                        <code className="rounded bg-muted px-2 py-1 font-mono text-sm">
                            {flags.global ? "g" : ""}
                            {flags.ignoreCase ? "i" : ""}
                            {flags.multiline ? "m" : ""}
                            {flags.dotAll ? "s" : ""}
                            {flags.unicode ? "u" : ""}
                        </code>
                    </div>

                    {/* Flags */}
                    <div className="flex flex-wrap gap-2">
                        <Button
                            variant={flags.global ? "default" : "outline"}
                            size="sm"
                            onClick={() => toggleFlag("global")}
                        >
                            g <span className="ml-1 text-xs opacity-70">global</span>
                        </Button>
                        <Button
                            variant={flags.ignoreCase ? "default" : "outline"}
                            size="sm"
                            onClick={() => toggleFlag("ignoreCase")}
                        >
                            i <span className="ml-1 text-xs opacity-70">ignore case</span>
                        </Button>
                        <Button
                            variant={flags.multiline ? "default" : "outline"}
                            size="sm"
                            onClick={() => toggleFlag("multiline")}
                        >
                            m <span className="ml-1 text-xs opacity-70">multiline</span>
                        </Button>
                        <Button
                            variant={flags.dotAll ? "default" : "outline"}
                            size="sm"
                            onClick={() => toggleFlag("dotAll")}
                        >
                            s <span className="ml-1 text-xs opacity-70">dotAll</span>
                        </Button>
                        <Button
                            variant={flags.unicode ? "default" : "outline"}
                            size="sm"
                            onClick={() => toggleFlag("unicode")}
                        >
                            u <span className="ml-1 text-xs opacity-70">unicode</span>
                        </Button>
                    </div>

                    {/* Error */}
                    {!result.success && result.error && (
                        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-sm text-destructive">
                            {result.error}
                        </div>
                    )}
                </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Test String */}
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Test String</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Textarea
                            placeholder="Enter text to test against the pattern..."
                            value={testString}
                            onChange={(e) => setTestString(e.target.value)}
                            className="min-h-[200px] font-mono text-sm"
                        />
                    </CardContent>
                </Card>

                {/* Results */}
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">Matches</CardTitle>
                            {result.success && (
                                <Badge variant={result.matchCount > 0 ? "default" : "secondary"}>
                                    {result.matchCount} match{result.matchCount !== 1 ? "es" : ""}
                                </Badge>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent>
                        {highlightedText ? (
                            <div className="min-h-[200px] overflow-auto rounded-lg border bg-muted/30 p-4 font-mono text-sm whitespace-pre-wrap">
                                {highlightedText.map((part, index) =>
                                    part.isMatch ? (
                                        <mark
                                            key={index}
                                            className="rounded bg-primary/30 px-0.5 text-primary-foreground"
                                        >
                                            {part.text}
                                        </mark>
                                    ) : (
                                        <span key={index}>{part.text}</span>
                                    )
                                )}
                            </div>
                        ) : testString ? (
                            <div className="min-h-[200px] overflow-auto rounded-lg border bg-muted/30 p-4 font-mono text-sm whitespace-pre-wrap">
                                {testString}
                            </div>
                        ) : (
                            <div className="flex min-h-[200px] items-center justify-center rounded-lg border border-dashed text-muted-foreground">
                                <p>Enter a pattern and test string</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Match Details */}
            {result.success && result.matches.length > 0 && (
                <Card className="mt-6">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Match Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="max-h-[200px] overflow-auto space-y-2">
                            {result.matches.map((match, index) => (
                                <div
                                    key={index}
                                    className="flex items-center justify-between rounded-md border bg-muted/30 px-4 py-2"
                                >
                                    <div className="flex items-center gap-4">
                                        <span className="text-xs text-muted-foreground">#{index + 1}</span>
                                        <code className="font-mono text-sm">&quot;{match.match}&quot;</code>
                                        <span className="text-xs text-muted-foreground">
                                            at index {match.index}
                                        </span>
                                    </div>
                                    <CopyButton text={match.match} />
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </ToolLayout>
    );
}
