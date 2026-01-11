"use client";

import { useState, useRef, useCallback } from "react";
import { ToolLayout } from "@/components/tool-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarCode01Icon, Download01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import JsBarcode from "jsbarcode";
import {
    validateBarcodeInput,
    getBarcodeFormats,
    type BarcodeFormat,
    type BarcodeOptions,
    barcodeDefaultOptions,
} from "@/lib/barcode";

export default function BarcodePage() {
    const [value, setValue] = useState("");
    const [format, setFormat] = useState<BarcodeFormat>("CODE128");
    const [options, setOptions] = useState<BarcodeOptions>(barcodeDefaultOptions);
    const [error, setError] = useState<string | null>(null);
    const [generated, setGenerated] = useState(false);
    const svgRef = useRef<SVGSVGElement>(null);

    const generateBarcode = useCallback(() => {
        if (!svgRef.current || !value.trim()) return;

        const validation = validateBarcodeInput(value, format);
        if (!validation.valid) {
            setError(validation.error || "Invalid input");
            setGenerated(false);
            return;
        }

        try {
            JsBarcode(svgRef.current, value, {
                format,
                width: options.width || 2,
                height: options.height || 100,
                displayValue: options.displayValue !== false,
                fontSize: options.fontSize || 16,
                background: options.background || "#ffffff",
                lineColor: options.lineColor || "#000000",
            });
            setError(null);
            setGenerated(true);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Failed to generate barcode");
            setGenerated(false);
        }
    }, [value, format, options]);

    const handleDownload = () => {
        if (!svgRef.current) return;
        const svgData = new XMLSerializer().serializeToString(svgRef.current);
        const svgBlob = new Blob([svgData], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(svgBlob);
        const link = document.createElement("a");
        link.download = `barcode-${format}-${Date.now()}.svg`;
        link.href = url;
        link.click();
        URL.revokeObjectURL(url);
    };

    const handleValueChange = (newValue: string) => {
        setValue(newValue);
        setGenerated(false);
    };

    const formats = getBarcodeFormats();

    return (
        <ToolLayout title="Barcode Generator" description="Generate barcodes in multiple formats" icon={BarCode01Icon}>
            <div className="grid gap-6 lg:grid-cols-2">
                <div className="space-y-4">
                    <Card>
                        <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Format</CardTitle></CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-2">
                                {formats.map((f) => (
                                    <Button key={f.value} variant={format === f.value ? "default" : "outline"} size="sm" onClick={() => { setFormat(f.value); setGenerated(false); }}>{f.value}</Button>
                                ))}
                            </div>
                            <p className="mt-2 text-xs text-muted-foreground">{formats.find((f) => f.value === format)?.label}</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Value</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex gap-2">
                                <Input placeholder={format === "EAN13" ? "0123456789012" : "Enter value..."} value={value} onChange={(e) => handleValueChange(e.target.value)} className="font-mono flex-1" />
                                <Button onClick={generateBarcode} disabled={!value.trim()}>Generate</Button>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                {format === "EAN13" && "Enter 12-13 digits"}
                                {format === "EAN8" && "Enter 7-8 digits"}
                                {format === "UPC" && "Enter 11-12 digits"}
                                {format === "CODE128" && "Any text or numbers"}
                                {format === "CODE39" && "A-Z, 0-9, and special characters"}
                                {format === "ITF14" && "Enter 13-14 digits"}
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Options</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-4">
                                <label className="text-sm text-muted-foreground min-w-[80px]">Height:</label>
                                <Input type="number" min={50} max={200} value={options.height || 100} onChange={(e) => setOptions((o) => ({ ...o, height: parseInt(e.target.value) || 100 }))} className="w-24" />
                                <span className="text-sm text-muted-foreground">px</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <label className="text-sm text-muted-foreground min-w-[80px]">Bar Width:</label>
                                <Input type="number" min={1} max={5} value={options.width || 2} onChange={(e) => setOptions((o) => ({ ...o, width: parseInt(e.target.value) || 2 }))} className="w-24" />
                            </div>
                            <div className="flex items-center gap-4">
                                <label className="text-sm text-muted-foreground min-w-[80px]">Show Value:</label>
                                <Button variant={options.displayValue !== false ? "default" : "outline"} size="sm" onClick={() => setOptions((o) => ({ ...o, displayValue: !o.displayValue }))}>{options.displayValue !== false ? "Yes" : "No"}</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                            <CardTitle className="text-sm font-medium">Barcode</CardTitle>
                            {generated && !error && (
                                <Button variant="outline" size="sm" onClick={handleDownload}>
                                    <HugeiconsIcon icon={Download01Icon} className="size-4" />
                                    <span className="ml-1">Download SVG</span>
                                </Button>
                            )}
                        </div>
                    </CardHeader>
                    <CardContent>
                        {error ? (
                            <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">{error}</div>
                        ) : generated ? (
                            <div className="flex flex-col items-center gap-4">
                                <div className="rounded-lg border bg-white p-4 overflow-auto max-w-full"><svg ref={svgRef} /></div>
                            </div>
                        ) : (
                            <div className="flex min-h-[200px] items-center justify-center rounded-lg border border-dashed text-muted-foreground">
                                <div className="text-center">
                                    <HugeiconsIcon icon={BarCode01Icon} className="mx-auto mb-4 size-12 opacity-50" />
                                    <p>Enter a value and click Generate</p>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </ToolLayout>
    );
}
