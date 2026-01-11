export interface JwtParts {
    header: Record<string, unknown> | null;
    payload: Record<string, unknown> | null;
    signature: string;
    raw: {
        header: string;
        payload: string;
        signature: string;
    };
}

export interface JwtError {
    message: string;
    part?: "header" | "payload" | "signature";
}

function base64UrlDecode(str: string): string {
    // Replace URL-safe characters
    const base64 = str.replace(/-/g, "+").replace(/_/g, "/");
    // Add padding if needed
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");

    try {
        return decodeURIComponent(
            atob(padded)
                .split("")
                .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
                .join("")
        );
    } catch {
        return atob(padded);
    }
}

export function decodeJwt(token: string): { parts: JwtParts | null; error: JwtError | null } {
    if (!token || typeof token !== "string") {
        return { parts: null, error: { message: "Please enter a JWT token" } };
    }

    const parts = token.trim().split(".");

    if (parts.length !== 3) {
        return {
            parts: null,
            error: { message: "Invalid JWT format. Expected 3 parts separated by dots." }
        };
    }

    const [headerB64, payloadB64, signatureB64] = parts;

    let header: Record<string, unknown> | null = null;
    let payload: Record<string, unknown> | null = null;

    try {
        const headerJson = base64UrlDecode(headerB64);
        header = JSON.parse(headerJson);
    } catch {
        return {
            parts: null,
            error: { message: "Failed to decode header. Invalid Base64 or JSON.", part: "header" }
        };
    }

    try {
        const payloadJson = base64UrlDecode(payloadB64);
        payload = JSON.parse(payloadJson);
    } catch {
        return {
            parts: null,
            error: { message: "Failed to decode payload. Invalid Base64 or JSON.", part: "payload" }
        };
    }

    return {
        parts: {
            header,
            payload,
            signature: signatureB64,
            raw: {
                header: headerB64,
                payload: payloadB64,
                signature: signatureB64,
            },
        },
        error: null,
    };
}

export function formatTimestamp(timestamp: number): string {
    try {
        const date = new Date(timestamp * 1000);
        return date.toLocaleString();
    } catch {
        return "Invalid timestamp";
    }
}
