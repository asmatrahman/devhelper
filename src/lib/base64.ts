export interface Base64Result {
    success: boolean;
    result: string;
    error?: string;
}

export function encodeBase64(text: string): Base64Result {
    try {
        // Handle UTF-8 encoding
        const utf8Bytes = new TextEncoder().encode(text);
        const binaryString = Array.from(utf8Bytes, (byte) => String.fromCharCode(byte)).join("");
        const result = btoa(binaryString);
        return { success: true, result };
    } catch (error) {
        return {
            success: false,
            result: "",
            error: `Encoding failed: ${error instanceof Error ? error.message : "Unknown error"}`
        };
    }
}

export function decodeBase64(encoded: string): Base64Result {
    try {
        // Remove whitespace and newlines
        const cleaned = encoded.replace(/\s/g, "");

        // Validate base64 format
        if (!/^[A-Za-z0-9+/]*={0,2}$/.test(cleaned)) {
            return { success: false, result: "", error: "Invalid Base64 characters detected" };
        }

        const binaryString = atob(cleaned);
        const bytes = Uint8Array.from(binaryString, (char) => char.charCodeAt(0));
        const result = new TextDecoder("utf-8").decode(bytes);
        return { success: true, result };
    } catch (error) {
        return {
            success: false,
            result: "",
            error: `Decoding failed: ${error instanceof Error ? error.message : "Invalid Base64 string"}`
        };
    }
}

export function isValidBase64(str: string): boolean {
    const cleaned = str.replace(/\s/g, "");
    if (cleaned.length === 0) return false;
    if (cleaned.length % 4 !== 0) return false;
    return /^[A-Za-z0-9+/]*={0,2}$/.test(cleaned);
}
