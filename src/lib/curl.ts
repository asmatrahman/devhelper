export interface CurlParseResult {
    method: string;
    url: string;
    headers: Record<string, string>;
    body?: string;
}

export interface ConvertResult {
    success: boolean;
    result: string;
    error?: string;
}

export function parseCurl(curlCommand: string): CurlParseResult | null {
    try {
        let cmd = curlCommand.trim();
        if (cmd.toLowerCase().startsWith("curl")) cmd = cmd.slice(4).trim();
        cmd = cmd.replace(/\\\s*\n/g, " ");

        const result: CurlParseResult = { method: "GET", url: "", headers: {} };
        const urlMatch = cmd.match(/['"]?(https?:\/\/[^\s'"]+)['"]?/);
        if (urlMatch) result.url = urlMatch[1];

        const methodMatch = cmd.match(/-X\s+['"]?(\w+)['"]?/i);
        if (methodMatch) result.method = methodMatch[1].toUpperCase();

        const headerRegex = /-H\s+['"]([^'"]+)['"]/gi;
        let headerMatch;
        while ((headerMatch = headerRegex.exec(cmd)) !== null) {
            const [key, ...valueParts] = headerMatch[1].split(":");
            result.headers[key.trim()] = valueParts.join(":").trim();
        }

        const dataMatch = cmd.match(/(?:-d|--data|--data-raw)\s+['"](.+?)['"]/);
        if (dataMatch) {
            result.body = dataMatch[1];
            if (!result.method || result.method === "GET") result.method = "POST";
        }
        return result;
    } catch { return null; }
}

export function curlToFetch(parsed: CurlParseResult): string {
    const opts: string[] = [];
    if (parsed.method !== "GET") opts.push(`  method: "${parsed.method}"`);
    if (Object.keys(parsed.headers).length > 0) {
        const h = Object.entries(parsed.headers).map(([k, v]) => `    "${k}": "${v}"`).join(",\n");
        opts.push(`  headers: {\n${h}\n  }`);
    }
    if (parsed.body) opts.push(`  body: "${parsed.body.replace(/"/g, '\\"')}"`);
    return opts.length === 0 ? `fetch("${parsed.url}");` : `fetch("${parsed.url}", {\n${opts.join(",\n")}\n});`;
}

export function curlToAxios(parsed: CurlParseResult): string {
    const cfg: string[] = [`  method: "${parsed.method.toLowerCase()}"`, `  url: "${parsed.url}"`];
    if (Object.keys(parsed.headers).length > 0) {
        const h = Object.entries(parsed.headers).map(([k, v]) => `    "${k}": "${v}"`).join(",\n");
        cfg.push(`  headers: {\n${h}\n  }`);
    }
    if (parsed.body) {
        try { cfg.push(`  data: ${JSON.stringify(JSON.parse(parsed.body), null, 2)}`); }
        catch { cfg.push(`  data: "${parsed.body.replace(/"/g, '\\"')}"`); }
    }
    return `axios({\n${cfg.join(",\n")}\n});`;
}

export function convertCurl(curlCommand: string, target: "fetch" | "axios"): ConvertResult {
    const parsed = parseCurl(curlCommand);
    if (!parsed || !parsed.url) return { success: false, result: "", error: "Could not parse curl command." };
    return { success: true, result: target === "fetch" ? curlToFetch(parsed) : curlToAxios(parsed) };
}
