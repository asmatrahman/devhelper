export interface UrlParseResult {
    protocol: string;
    host: string;
    hostname: string;
    port: string;
    pathname: string;
    search: string;
    hash: string;
    params: Record<string, string>;
}

export function encodeUrl(text: string): string {
    return encodeURIComponent(text);
}

export function decodeUrl(encoded: string): { success: boolean; result: string; error?: string } {
    try {
        return { success: true, result: decodeURIComponent(encoded) };
    } catch (error) {
        return {
            success: false,
            result: "",
            error: error instanceof Error ? error.message : "Failed to decode URL",
        };
    }
}

export function encodeUrlFull(text: string): string {
    return encodeURI(text);
}

export function decodeUrlFull(encoded: string): { success: boolean; result: string; error?: string } {
    try {
        return { success: true, result: decodeURI(encoded) };
    } catch (error) {
        return {
            success: false,
            result: "",
            error: error instanceof Error ? error.message : "Failed to decode URL",
        };
    }
}

export function parseUrl(url: string): { success: boolean; result?: UrlParseResult; error?: string } {
    try {
        const parsed = new URL(url);
        const params: Record<string, string> = {};
        parsed.searchParams.forEach((value, key) => {
            params[key] = value;
        });

        return {
            success: true,
            result: {
                protocol: parsed.protocol,
                host: parsed.host,
                hostname: parsed.hostname,
                port: parsed.port,
                pathname: parsed.pathname,
                search: parsed.search,
                hash: parsed.hash,
                params,
            },
        };
    } catch (error) {
        return {
            success: false,
            error: error instanceof Error ? error.message : "Invalid URL",
        };
    }
}

export function buildUrl(
    base: string,
    params: Record<string, string>
): { success: boolean; result: string; error?: string } {
    try {
        const url = new URL(base);
        Object.entries(params).forEach(([key, value]) => {
            if (value) {
                url.searchParams.set(key, value);
            }
        });
        return { success: true, result: url.toString() };
    } catch (error) {
        return {
            success: false,
            result: "",
            error: error instanceof Error ? error.message : "Invalid base URL",
        };
    }
}

export function parseQueryString(queryString: string): Record<string, string> {
    const params: Record<string, string> = {};
    const search = queryString.startsWith("?") ? queryString.slice(1) : queryString;

    if (!search) return params;

    const searchParams = new URLSearchParams(search);
    searchParams.forEach((value, key) => {
        params[key] = value;
    });

    return params;
}

export function buildQueryString(params: Record<string, string>): string {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
        if (value) {
            searchParams.set(key, value);
        }
    });
    return searchParams.toString();
}
