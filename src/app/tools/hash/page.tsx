"use client";

import { useState } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { CopyButton } from "@/components/copy-button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LockPasswordIcon, Delete01Icon, AlertCircleIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { generateHash, getHashAlgorithms, hashFile, type HashAlgorithm } from "@/lib/hash";

export default function HashPage() {
    const [input, setInput] = useState("");
    const [algorithm, setAlgorithm] = useState<HashAlgorithm>("SHA-256");
    const [hash, setHash] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [fileName, setFileName] = useState<string | null>(null);

    const algorithms = getHashAlgorithms();

    const handleInputChange = async (value: string) => {
        setInput(value);
        setFileName(null);
        if (!value.trim()) {
            setHash(null);
            setError(null);
            return;
        }

        const result = await generateHash(value, algorithm);
        if (result.success && result.hash) {
            setHash(result.hash);
            setError(null);
        }
    };

    const handleAlgorithmChange = async (alg: HashAlgorithm) => {
        setAlgorithm(alg);
        if (input.trim()) {
            const result = await generateHash(input, alg);
            if (result.success && result.hash) {
                setHash(result.hash);
                setError(null);
            }
        }
    };

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setFileName(file.name);
        setInput("");
        setIsLoading(true);

        const result = await hashFile(file, algorithm);
        setIsLoading(false);

        if (result.success && result.hash) {
            setHash(result.hash);
            setError(null);
        } else {
            setError(result.error || "Failed to hash file");
            setHash(null);
        }
    };

    const handleClear = () => {
        setInput("");
        setHash(null);
        setError(null);
        setFileName(null);
    };

    const currentAlg = algorithms.find((a) => a.value === algorithm);

    return (
        <ToolLayout
            title="Hash Generator"
            description="Generate cryptographic hashes"
            icon={LockPasswordIcon}
        >
            {/* Algorithm Selector */}
            <Card className="mb-6">
                <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">Algorithm</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-2">
                        {algorithms.map((alg) => (
                            <Button
                                key={alg.value}
                                variant={algorithm === alg.value ? "default" : "outline"}
                                size="sm"
                                onClick={() => handleAlgorithmChange(alg.value)}
                            >
                                {alg.value}
                                {alg.warning && (
                                    <HugeiconsIcon icon={AlertCircleIcon} className="ml-1 size-3 text-yellow-500" />
                                )}
                            </Button>
                        ))}
                    </div>
                    {currentAlg?.warning && (
                        <p className="mt-2 text-sm text-yellow-500">
                            ⚠️ {currentAlg.warning}
                        </p>
                    )}
                </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Input */}
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">Input</CardTitle>
                            <Button variant="ghost" size="sm" onClick={handleClear}>
                                <HugeiconsIcon icon={Delete01Icon} className="size-4" />
                                <span className="ml-1">Clear</span>
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Textarea
                            placeholder="Enter text to hash..."
                            value={input}
                            onChange={(e) => handleInputChange(e.target.value)}
                            className="min-h-[150px] font-mono text-sm"
                        />

                        <div className="flex items-center gap-3">
                            <span className="text-sm text-muted-foreground">or</span>
                            <label className="cursor-pointer">
                                <Input
                                    type="file"
                                    onChange={handleFileSelect}
                                    className="hidden"
                                />
                                <Button variant="outline" size="sm" asChild>
                                    <span>Choose File</span>
                                </Button>
                            </label>
                            {fileName && (
                                <Badge variant="secondary">{fileName}</Badge>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Output */}
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">{algorithm} Hash</CardTitle>
                            {hash && <CopyButton text={hash} label="Copy" />}
                        </div>
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                            <div className="flex min-h-[150px] items-center justify-center">
                                <p className="text-muted-foreground">Generating hash...</p>
                            </div>
                        ) : error ? (
                            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
                                {error}
                            </div>
                        ) : hash ? (
                            <div className="space-y-4">
                                <pre className="overflow-auto break-all whitespace-pre-wrap rounded-lg border bg-muted/50 p-4 font-mono text-sm">
                                    {hash}
                                </pre>
                                <div className="flex items-center justify-between text-xs text-muted-foreground">
                                    <span>{hash.length} characters</span>
                                    <span>{hash.length * 4} bits</span>
                                </div>
                            </div>
                        ) : (
                            <div className="flex min-h-[150px] items-center justify-center rounded-lg border border-dashed text-muted-foreground">
                                <p>Hash will appear here</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </ToolLayout>
    );
}
