import QRCode from "qrcode";

export type QRErrorCorrectionLevel = "L" | "M" | "Q" | "H";

export interface QROptions {
    width?: number;
    margin?: number;
    errorCorrectionLevel?: QRErrorCorrectionLevel;
    color?: {
        dark?: string;
        light?: string;
    };
}

export interface QRResult {
    success: boolean;
    dataUrl?: string;
    svg?: string;
    error?: string;
}

const defaultOptions: QROptions = {
    width: 256,
    margin: 2,
    errorCorrectionLevel: "M",
    color: {
        dark: "#000000",
        light: "#ffffff",
    },
};

export async function generateQRDataUrl(
    text: string,
    options: QROptions = {}
): Promise<QRResult> {
    if (!text.trim()) {
        return { success: false, error: "Please enter text or URL" };
    }

    try {
        const opts = { ...defaultOptions, ...options };
        const dataUrl = await QRCode.toDataURL(text, {
            width: opts.width,
            margin: opts.margin,
            errorCorrectionLevel: opts.errorCorrectionLevel,
            color: opts.color,
        });
        return { success: true, dataUrl };
    } catch (error) {
        return {
            success: false,
            error: error instanceof Error ? error.message : "Failed to generate QR code",
        };
    }
}

export async function generateQRSvg(
    text: string,
    options: QROptions = {}
): Promise<QRResult> {
    if (!text.trim()) {
        return { success: false, error: "Please enter text or URL" };
    }

    try {
        const opts = { ...defaultOptions, ...options };
        const svg = await QRCode.toString(text, {
            type: "svg",
            width: opts.width,
            margin: opts.margin,
            errorCorrectionLevel: opts.errorCorrectionLevel,
            color: opts.color,
        });
        return { success: true, svg };
    } catch (error) {
        return {
            success: false,
            error: error instanceof Error ? error.message : "Failed to generate QR code",
        };
    }
}

export function generateWiFiString(
    ssid: string,
    password: string,
    encryption: "WPA" | "WEP" | "nopass" = "WPA",
    hidden: boolean = false
): string {
    const escapedSsid = ssid.replace(/[\\;,:\"]/g, "\\$&");
    const escapedPassword = password.replace(/[\\;,:\"]/g, "\\$&");
    return `WIFI:T:${encryption};S:${escapedSsid};P:${escapedPassword};H:${hidden ? "true" : "false"};;`;
}

export function generateVCardString(
    name: string,
    phone?: string,
    email?: string,
    company?: string
): string {
    let vcard = "BEGIN:VCARD\nVERSION:3.0\n";
    vcard += `FN:${name}\n`;
    if (phone) vcard += `TEL:${phone}\n`;
    if (email) vcard += `EMAIL:${email}\n`;
    if (company) vcard += `ORG:${company}\n`;
    vcard += "END:VCARD";
    return vcard;
}
