"use client";

import { useState } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { CopyButton } from "@/components/copy-button";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Key01Icon, Delete01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { decodeJwt, formatTimestamp, type JwtParts } from "@/lib/jwt";

export default function JwtDecoderPage() {
    const [token, setToken] = useState("");
    const [parts, setParts] = useState<JwtParts | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleDecode = () => {
        const result = decodeJwt(token);
        if (result.error) {
            setError(result.error.message);
            setParts(null);
        } else {
            setParts(result.parts);
            setError(null);
        }
    };

    const handleClear = () => {
        setToken("");
        setParts(null);
        setError(null);
    };

    // Auto-decode on paste
    const handleTokenChange = (value: string) => {
        setToken(value);
        if (value.trim()) {
            const result = decodeJwt(value);
            if (result.error) {
                setError(result.error.message);
                setParts(null);
            } else {
                setParts(result.parts);
                setError(null);
            }
        } else {
            setParts(null);
            setError(null);
        }
    };

    return (
        <ToolLayout
            title="JWT Decoder"
            description="Decode and inspect JSON Web Tokens"
            icon={Key01Icon}
        >
            <div className="grid gap-6 lg:grid-cols-2">
                {/* Input Section */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="text-sm font-medium text-muted-foreground">Paste JWT Token</h2>
                        <Button variant="ghost" size="sm" onClick={handleClear}>
                            <HugeiconsIcon icon={Delete01Icon} className="size-4" />
                            <span className="ml-1">Clear</span>
                        </Button>
                    </div>
                    <Textarea
                        placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                        value={token}
                        onChange={(e) => handleTokenChange(e.target.value)}
                        className="min-h-[200px] font-mono text-sm"
                    />
                    <Button onClick={handleDecode} className="w-full">
                        Decode JWT
                    </Button>

                    {error && (
                        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
                            {error}
                        </div>
                    )}
                </div>

                {/* Output Section */}
                <div className="space-y-4">
                    {parts ? (
                        <>
                            {/* Header */}
                            <Card>
                                <CardHeader className="pb-2">
                                    <div className="flex items-center justify-between">
                                        <CardTitle className="text-sm font-medium">Header</CardTitle>
                                        <div className="flex items-center gap-2">
                                            {typeof parts.header?.alg === "string" && (
                                                <Badge variant="secondary">{parts.header.alg}</Badge>
                                            )}
                                            <CopyButton text={JSON.stringify(parts.header, null, 2)} />
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <pre className="overflow-auto rounded-md bg-muted/50 p-3 text-sm font-mono">
                                        {JSON.stringify(parts.header, null, 2)}
                                    </pre>
                                </CardContent>
                            </Card>

                            {/* Payload */}
                            <Card>
                                <CardHeader className="pb-2">
                                    <div className="flex items-center justify-between">
                                        <CardTitle className="text-sm font-medium">Payload</CardTitle>
                                        <CopyButton text={JSON.stringify(parts.payload, null, 2)} />
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <pre className="overflow-auto rounded-md bg-muted/50 p-3 text-sm font-mono">
                                        {JSON.stringify(parts.payload, null, 2)}
                                    </pre>

                                    {/* Timestamp hints */}
                                    {parts.payload && (
                                        <div className="space-y-1 text-xs text-muted-foreground">
                                            {typeof parts.payload.iat === "number" && (
                                                <p>
                                                    <span className="font-medium">Issued:</span>{" "}
                                                    {formatTimestamp(parts.payload.iat)}
                                                </p>
                                            )}
                                            {typeof parts.payload.exp === "number" && (
                                                <p>
                                                    <span className="font-medium">Expires:</span>{" "}
                                                    {formatTimestamp(parts.payload.exp)}
                                                </p>
                                            )}
                                            {typeof parts.payload.nbf === "number" && (
                                                <p>
                                                    <span className="font-medium">Not Before:</span>{" "}
                                                    {formatTimestamp(parts.payload.nbf)}
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </CardContent>
                            </Card>

                            {/* Signature */}
                            <Card>
                                <CardHeader className="pb-2">
                                    <div className="flex items-center justify-between">
                                        <CardTitle className="text-sm font-medium">Signature</CardTitle>
                                        <CopyButton text={parts.signature} />
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="break-all rounded-md bg-muted/50 p-3 text-sm font-mono">
                                        {parts.signature}
                                    </p>
                                    <p className="mt-2 text-xs text-muted-foreground">
                                        Note: Signature verification is not performed (frontend-only)
                                    </p>
                                </CardContent>
                            </Card>
                        </>
                    ) : (
                        <div className="flex h-full items-center justify-center rounded-lg border border-dashed p-12 text-center text-muted-foreground">
                            <div>
                                <HugeiconsIcon icon={Key01Icon} className="mx-auto mb-4 size-12 opacity-50" />
                                <p>Paste a JWT token to decode it</p>
                                <p className="mt-1 text-sm">Header, payload, and signature will appear here</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </ToolLayout>
    );
}
