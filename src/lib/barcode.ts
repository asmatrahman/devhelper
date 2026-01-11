export type BarcodeFormat =
    | "CODE128"
    | "CODE39"
    | "EAN13"
    | "EAN8"
    | "UPC"
    | "ITF14"
    | "MSI"
    | "pharmacode";

export interface BarcodeOptions {
    format?: BarcodeFormat;
    width?: number;
    height?: number;
    displayValue?: boolean;
    fontSize?: number;
    background?: string;
    lineColor?: string;
}

export interface BarcodeResult {
    success: boolean;
    svg?: string;
    error?: string;
}

const defaultOptions: BarcodeOptions = {
    format: "CODE128",
    width: 2,
    height: 100,
    displayValue: true,
    fontSize: 16,
    background: "#ffffff",
    lineColor: "#000000",
};

export function validateBarcodeInput(text: string, format: BarcodeFormat): { valid: boolean; error?: string } {
    if (!text.trim()) {
        return { valid: false, error: "Please enter a value" };
    }

    switch (format) {
        case "EAN13":
            if (!/^\d{12,13}$/.test(text)) {
                return { valid: false, error: "EAN-13 requires exactly 12-13 digits" };
            }
            break;
        case "EAN8":
            if (!/^\d{7,8}$/.test(text)) {
                return { valid: false, error: "EAN-8 requires exactly 7-8 digits" };
            }
            break;
        case "UPC":
            if (!/^\d{11,12}$/.test(text)) {
                return { valid: false, error: "UPC requires exactly 11-12 digits" };
            }
            break;
        case "ITF14":
            if (!/^\d{13,14}$/.test(text)) {
                return { valid: false, error: "ITF-14 requires exactly 13-14 digits" };
            }
            break;
        case "CODE39":
            if (!/^[A-Z0-9\-\.\ \$\/\+\%]+$/i.test(text)) {
                return { valid: false, error: "CODE39 only supports A-Z, 0-9, and - . $ / + % SPACE" };
            }
            break;
    }

    return { valid: true };
}

export function getBarcodeFormats(): { value: BarcodeFormat; label: string }[] {
    return [
        { value: "CODE128", label: "Code 128 (Universal)" },
        { value: "CODE39", label: "Code 39 (Alphanumeric)" },
        { value: "EAN13", label: "EAN-13 (Retail)" },
        { value: "EAN8", label: "EAN-8 (Small products)" },
        { value: "UPC", label: "UPC (US/Canada)" },
        { value: "ITF14", label: "ITF-14 (Shipping)" },
    ];
}

export { defaultOptions as barcodeDefaultOptions };
