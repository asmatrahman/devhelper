"use client";

import { useState, useCallback } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { CopyButton } from "@/components/copy-button";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PasswordValidationIcon, RefreshIcon, Copy01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
    generatePassword,
    generateBulkPasswords,
    checkPasswordStrength,
    defaultPasswordOptions,
    type PasswordOptions,
    type PasswordResult,
} from "@/lib/password";

export default function PasswordPage() {
    const [options, setOptions] = useState<PasswordOptions>(defaultPasswordOptions);
    const [count, setCount] = useState(1);
    const [passwords, setPasswords] = useState<PasswordResult[]>([generatePassword()]);
    const [checkInput, setCheckInput] = useState("");
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

    const handleGenerate = useCallback(() => {
        if (count === 1) {
            setPasswords([generatePassword(options)]);
        } else {
            setPasswords(generateBulkPasswords(count, options));
        }
    }, [options, count]);

    const handleCopySingle = async (password: string, index: number) => {
        try {
            await navigator.clipboard.writeText(password);
            setCopiedIndex(index);
            setTimeout(() => setCopiedIndex(null), 2000);
        } catch { }
    };

    const checkResult = checkInput ? checkPasswordStrength(checkInput) : null;

    return (
        <ToolLayout
            title="Password Tools"
            description="Generate and check password strength"
            icon={PasswordValidationIcon}
        >
            <div className="grid gap-6 lg:grid-cols-2">
                {/* Generator */}
                <div className="space-y-4">
                    <Card>
                        <CardHeader className="pb-2">
                            <CardTitle className="text-sm font-medium">Generator Options</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-4">
                                <label className="text-sm text-muted-foreground min-w-[60px]">Length:</label>
                                <Input
                                    type="number"
                                    min={4}
                                    max={128}
                                    value={options.length}
                                    onChange={(e) =>
                                        setOptions((o) => ({ ...o, length: parseInt(e.target.value) || 16 }))
                                    }
                                    className="w-24"
                                />
                                <input
                                    type="range"
                                    min={4}
                                    max={64}
                                    value={options.length}
                                    onChange={(e) =>
                                        setOptions((o) => ({ ...o, length: parseInt(e.target.value) }))
                                    }
                                    className="flex-1"
                                />
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <Button
                                    variant={options.uppercase ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setOptions((o) => ({ ...o, uppercase: !o.uppercase }))}
                                >
                                    A-Z
                                </Button>
                                <Button
                                    variant={options.lowercase ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setOptions((o) => ({ ...o, lowercase: !o.lowercase }))}
                                >
                                    a-z
                                </Button>
                                <Button
                                    variant={options.numbers ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setOptions((o) => ({ ...o, numbers: !o.numbers }))}
                                >
                                    0-9
                                </Button>
                                <Button
                                    variant={options.symbols ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setOptions((o) => ({ ...o, symbols: !o.symbols }))}
                                >
                                    !@#$
                                </Button>
                            </div>

                            <div className="flex items-center gap-4">
                                <label className="text-sm text-muted-foreground min-w-[60px]">Count:</label>
                                <Input
                                    type="number"
                                    min={1}
                                    max={100}
                                    value={count}
                                    onChange={(e) => {
                                        const n = parseInt(e.target.value) || 1;
                                        setCount(Math.min(100, Math.max(1, n)));
                                    }}
                                    className="w-24"
                                />
                            </div>

                            <Button onClick={handleGenerate} className="w-full">
                                <HugeiconsIcon icon={RefreshIcon} className="size-4 mr-2" />
                                Generate {count > 1 ? `${count} Passwords` : "Password"}
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Generated Passwords */}
                    <Card>
                        <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-sm font-medium">
                                    Generated ({passwords.length})
                                </CardTitle>
                                <CopyButton
                                    text={passwords.map((p) => p.password).join("\n")}
                                    label="Copy All"
                                    variant="outline"
                                />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="max-h-[300px] overflow-auto space-y-2">
                                {passwords.map((result, index) => (
                                    <div
                                        key={index}
                                        className="group flex items-center justify-between rounded-md border bg-muted/30 px-4 py-2"
                                    >
                                        <div className="flex items-center gap-3 overflow-hidden">
                                            <code className="font-mono text-sm truncate">{result.password}</code>
                                            <Badge
                                                variant="secondary"
                                                style={{ backgroundColor: `${result.strength.color}20`, color: result.strength.color }}
                                            >
                                                {result.strength.label}
                                            </Badge>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleCopySingle(result.password, index)}
                                            className="opacity-0 group-hover:opacity-100"
                                        >
                                            <HugeiconsIcon icon={Copy01Icon} className="size-4" />
                                            <span className="ml-1">{copiedIndex === index ? "Copied!" : "Copy"}</span>
                                        </Button>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Strength Checker */}
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Strength Checker</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Input
                            type="text"
                            placeholder="Enter password to check..."
                            value={checkInput}
                            onChange={(e) => setCheckInput(e.target.value)}
                            className="font-mono"
                        />

                        {checkResult && (
                            <div className="space-y-4">
                                <div className="flex items-center gap-3">
                                    <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                                        <div
                                            className="h-full transition-all"
                                            style={{
                                                width: `${(checkResult.score + 1) * 20}%`,
                                                backgroundColor: checkResult.color,
                                            }}
                                        />
                                    </div>
                                    <Badge
                                        variant="secondary"
                                        style={{ backgroundColor: `${checkResult.color}20`, color: checkResult.color }}
                                    >
                                        {checkResult.label}
                                    </Badge>
                                </div>

                                <div className="space-y-2 text-sm">
                                    <div className="flex items-center gap-2">
                                        <span className={checkInput.length >= 8 ? "text-green-500" : "text-muted-foreground"}>
                                            {checkInput.length >= 8 ? "✓" : "○"} At least 8 characters ({checkInput.length})
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={/[A-Z]/.test(checkInput) ? "text-green-500" : "text-muted-foreground"}>
                                            {/[A-Z]/.test(checkInput) ? "✓" : "○"} Uppercase letters
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={/[a-z]/.test(checkInput) ? "text-green-500" : "text-muted-foreground"}>
                                            {/[a-z]/.test(checkInput) ? "✓" : "○"} Lowercase letters
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={/[0-9]/.test(checkInput) ? "text-green-500" : "text-muted-foreground"}>
                                            {/[0-9]/.test(checkInput) ? "✓" : "○"} Numbers
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={/[^a-zA-Z0-9]/.test(checkInput) ? "text-green-500" : "text-muted-foreground"}>
                                            {/[^a-zA-Z0-9]/.test(checkInput) ? "✓" : "○"} Special characters
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {!checkInput && (
                            <div className="text-center text-muted-foreground py-8">
                                <p>Enter a password to check its strength</p>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </ToolLayout>
    );
}
