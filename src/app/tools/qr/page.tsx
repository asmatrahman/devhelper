"use client";

import { useState, useCallback } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QrCodeIcon, Download01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
    generateQRDataUrl,
    generateWiFiString,
    generateVCardString,
    type QROptions,
} from "@/lib/qr";
import Image from "next/image";

type QRMode = "text" | "url" | "wifi" | "vcard";

export default function QRCodePage() {
    const [mode, setMode] = useState<QRMode>("text");
    const [text, setText] = useState("");
    const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [options, setOptions] = useState<QROptions>({ width: 256, errorCorrectionLevel: "M" });
    const [ssid, setSsid] = useState("");
    const [wifiPassword, setWifiPassword] = useState("");
    const [encryption, setEncryption] = useState<"WPA" | "WEP" | "nopass">("WPA");
    const [vcardName, setVcardName] = useState("");
    const [vcardPhone, setVcardPhone] = useState("");
    const [vcardEmail, setVcardEmail] = useState("");
    const [vcardCompany, setVcardCompany] = useState("");

    const getContent = useCallback((): string => {
        switch (mode) {
            case "wifi": return generateWiFiString(ssid, wifiPassword, encryption);
            case "vcard": return generateVCardString(vcardName, vcardPhone, vcardEmail, vcardCompany);
            default: return text;
        }
    }, [mode, text, ssid, wifiPassword, encryption, vcardName, vcardPhone, vcardEmail, vcardCompany]);

    const handleGenerate = async () => {
        const content = getContent();
        if (!content.trim()) {
            setError("Please enter content to generate QR code");
            setQrDataUrl(null);
            return;
        }
        const result = await generateQRDataUrl(content, options);
        if (result.success && result.dataUrl) {
            setQrDataUrl(result.dataUrl);
            setError(null);
        } else {
            setError(result.error || "Failed to generate QR code");
            setQrDataUrl(null);
        }
    };

    const handleDownload = () => {
        if (!qrDataUrl) return;
        const link = document.createElement("a");
        link.download = `qr-code-${Date.now()}.png`;
        link.href = qrDataUrl;
        link.click();
    };

    return (
        <ToolLayout title="QR Code Generator" description="Generate QR codes for text, URLs, WiFi, and contacts" icon={QrCodeIcon}>
            <div className="grid gap-6 lg:grid-cols-2">
                <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                        {(["text", "url", "wifi", "vcard"] as const).map((m) => (
                            <Button key={m} variant={mode === m ? "default" : "outline"} size="sm" onClick={() => { setMode(m); setQrDataUrl(null); }}>
                                {m === "text" && "Text"}{m === "url" && "URL"}{m === "wifi" && "WiFi"}{m === "vcard" && "Contact"}
                            </Button>
                        ))}
                    </div>
                    <Card>
                        <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Content</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            {(mode === "text" || mode === "url") && (
                                <Textarea placeholder={mode === "url" ? "https://example.com" : "Enter text..."} value={text} onChange={(e) => setText(e.target.value)} className="min-h-[120px] font-mono" />
                            )}
                            {mode === "wifi" && (
                                <div className="space-y-3">
                                    <Input placeholder="Network Name (SSID)" value={ssid} onChange={(e) => setSsid(e.target.value)} />
                                    <Input type="password" placeholder="Password" value={wifiPassword} onChange={(e) => setWifiPassword(e.target.value)} />
                                    <div className="flex gap-2">
                                        {(["WPA", "WEP", "nopass"] as const).map((enc) => (
                                            <Button key={enc} variant={encryption === enc ? "default" : "outline"} size="sm" onClick={() => setEncryption(enc)}>{enc === "nopass" ? "None" : enc}</Button>
                                        ))}
                                    </div>
                                </div>
                            )}
                            {mode === "vcard" && (
                                <div className="space-y-3">
                                    <Input placeholder="Full Name *" value={vcardName} onChange={(e) => setVcardName(e.target.value)} />
                                    <Input placeholder="Phone Number" value={vcardPhone} onChange={(e) => setVcardPhone(e.target.value)} />
                                    <Input placeholder="Email" value={vcardEmail} onChange={(e) => setVcardEmail(e.target.value)} />
                                    <Input placeholder="Company" value={vcardCompany} onChange={(e) => setVcardCompany(e.target.value)} />
                                </div>
                            )}
                            <Button onClick={handleGenerate} className="w-full">Generate QR Code</Button>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Options</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-4">
                                <label className="text-sm text-muted-foreground">Size:</label>
                                <div className="flex gap-2">
                                    {[128, 256, 512].map((size) => (
                                        <Button key={size} variant={options.width === size ? "default" : "outline"} size="sm" onClick={() => setOptions((o) => ({ ...o, width: size }))}>{size}px</Button>
                                    ))}
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <label className="text-sm text-muted-foreground">Error Correction:</label>
                                <div className="flex gap-2">
                                    {(["L", "M", "Q", "H"] as const).map((level) => (
                                        <Button key={level} variant={options.errorCorrectionLevel === level ? "default" : "outline"} size="sm" onClick={() => setOptions((o) => ({ ...o, errorCorrectionLevel: level }))}>{level}</Button>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">QR Code</CardTitle>
                            {qrDataUrl && (
                                <Button variant="outline" size="sm" onClick={handleDownload}>
                                    <HugeiconsIcon icon={Download01Icon} className="size-4" />
                                    <span className="ml-1">Download</span>
                                </Button>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent>
                        {error ? (
                            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">{error}</div>
                        ) : qrDataUrl ? (
                            <div className="flex flex-col items-center gap-4">
                                <div className="rounded-lg border bg-white p-4">
                                    <Image src={qrDataUrl} alt="QR Code" width={options.width} height={options.width} />
                                </div>
                                <p className="text-xs text-muted-foreground">Scan with any QR code reader</p>
                            </div>
                        ) : (
                            <div className="flex min-h-[300px] items-center justify-center rounded-lg border border-dashed text-muted-foreground">
                                <div className="text-center">
                                    <HugeiconsIcon icon={QrCodeIcon} className="mx-auto mb-4 size-12 opacity-50" />
                                    <p>Enter content and click Generate</p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </ToolLayout>
    );
}
