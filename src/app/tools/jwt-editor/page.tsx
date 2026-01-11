"use client";

import { useState, useMemo } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { CopyButton } from "@/components/copy-button";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Key01Icon, Delete01Icon, AlertCircleIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { decodeJwt } from "@/lib/jwt";

function base64UrlEncode(str: string): string {
    const base64 = btoa(unescape(encodeURIComponent(str)));
    return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export default function JwtEditorPage() {
    const [token, setToken] = useState("");
    const [headerJson, setHeaderJson] = useState("");
    const [payloadJson, setPayloadJson] = useState("");
    const [signature, setSignature] = useState("");
    const [error, setError] = useState<string | null>(null);

    const handleTokenChange = (value: string) => {
        setToken(value);
        if (value.trim()) {
            const result = decodeJwt(value);
            if (result.parts) {
                setHeaderJson(JSON.stringify(result.parts.header, null, 2));
                setPayloadJson(JSON.stringify(result.parts.payload, null, 2));
                setSignature(result.parts.signature);
                setError(null);
            } else if (result.error) {
                setError(result.error.message);
            }
        }
    };

    const encodedToken = useMemo(() => {
        try {
            if (!headerJson || !payloadJson) return "";
            JSON.parse(headerJson);
            JSON.parse(payloadJson);
            const encodedHeader = base64UrlEncode(headerJson);
            const encodedPayload = base64UrlEncode(payloadJson);
            return `${encodedHeader}.${encodedPayload}.${signature}`;
        } catch {
            return "";
        }
    }, [headerJson, payloadJson, signature]);

    const handleClear = () => {
        setToken("");
        setHeaderJson("");
        setPayloadJson("");
        setSignature("");
        setError(null);
    };

    const handleSetNow = (field: "iat" | "nbf") => {
        try {
            const payload = JSON.parse(payloadJson);
            payload[field] = Math.floor(Date.now() / 1000);
            setPayloadJson(JSON.stringify(payload, null, 2));
        } catch { }
    };

    const handleSetExpiry = (minutes: number) => {
        try {
            const payload = JSON.parse(payloadJson);
            payload.exp = Math.floor(Date.now() / 1000) + minutes * 60;
            setPayloadJson(JSON.stringify(payload, null, 2));
        } catch { }
    };

    return (
        <ToolLayout
            title="JWT Editor"
            description="Decode, edit, and re-encode JSON Web Tokens"
            icon={Key01Icon}
        >
            {/* Warning */}
            <div className="mb-6 flex items-start gap-3 rounded-lg border border-yellow-500/50 bg-yellow-500/10 p-4">
                <HugeiconsIcon icon={AlertCircleIcon} className="mt-0.5 size-5 text-yellow-500" />
                <div className="text-sm">
                    <p className="font-medium text-yellow-500">No Signature Verification</p>
                    <p className="text-muted-foreground">
                        This tool runs in the browser and cannot verify or sign tokens.
                        The re-encoded token will have an invalid signature.
                    </p>
                </div>
            </div>

            <div className="space-y-6">
                {/* Input Token */}
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">Input JWT</CardTitle>
                            <Button variant="ghost" size="sm" onClick={handleClear}>
                                <HugeiconsIcon icon={Delete01Icon} className="size-4" />
                                <span className="ml-1">Clear</span>
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Textarea
                            placeholder="Paste JWT token here..."
                            value={token}
                            onChange={(e) => handleTokenChange(e.target.value)}
                            className="min-h-[100px] font-mono text-sm"
                        />
                    </CardContent>
                </Card>

                {error && (
                    <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
                        {error}
                    </div>
                )}

                {/* Editor */}
                <div className="grid gap-6 lg:grid-cols-2">
                    {/* Header */}
                    <Card>
                        <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-sm font-medium">Header</CardTitle>
                                <CopyButton text={headerJson} />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <Textarea
                                placeholder='{"alg": "HS256", "typ": "JWT"}'
                                value={headerJson}
                                onChange={(e) => setHeaderJson(e.target.value)}
                                className="min-h-[150px] font-mono text-sm"
                            />
                        </CardContent>
                    </Card>

                    {/* Payload */}
                    <Card>
                        <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-sm font-medium">Payload</CardTitle>
                                <CopyButton text={payloadJson} />
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <Textarea
                                placeholder='{"sub": "1234", "name": "John"}'
                                value={payloadJson}
                                onChange={(e) => setPayloadJson(e.target.value)}
                                className="min-h-[150px] font-mono text-sm"
                            />

                            {/* Quick Actions */}
                            <div className="flex flex-wrap gap-2">
                                <Button variant="outline" size="sm" onClick={() => handleSetNow("iat")}>
                                    Set iat=now
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => handleSetNow("nbf")}>
                                    Set nbf=now
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => handleSetExpiry(60)}>
                                    exp +1h
                                </Button>
                                <Button variant="outline" size="sm" onClick={() => handleSetExpiry(1440)}>
                                    exp +24h
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Output Token */}
                {encodedToken && (
                    <Card>
                        <CardHeader className="pb-2">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <CardTitle className="text-sm font-medium">Re-encoded Token</CardTitle>
                                    <Badge variant="secondary">Unsigned</Badge>
                                </div>
                                <CopyButton text={encodedToken} label="Copy" />
                            </div>
                        </CardHeader>
                        <CardContent>
                            <pre className="overflow-auto break-all whitespace-pre-wrap rounded-lg border bg-muted/50 p-4 font-mono text-sm">
                                {encodedToken}
                            </pre>
                        </CardContent>
                    </Card>
                )}
            </div>
        </ToolLayout>
    );
}
