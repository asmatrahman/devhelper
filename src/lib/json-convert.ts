import YAML from "yaml";

export interface ConversionResult {
    success: boolean;
    result: string;
    error?: string;
}

export function formatJson(input: string, indent: number = 2): ConversionResult {
    try {
        const parsed = JSON.parse(input);
        return { success: true, result: JSON.stringify(parsed, null, indent) };
    } catch (error) {
        return {
            success: false,
            result: "",
            error: error instanceof Error ? error.message : "Invalid JSON",
        };
    }
}

export function minifyJson(input: string): ConversionResult {
    try {
        const parsed = JSON.parse(input);
        return { success: true, result: JSON.stringify(parsed) };
    } catch (error) {
        return {
            success: false,
            result: "",
            error: error instanceof Error ? error.message : "Invalid JSON",
        };
    }
}

export function validateJson(input: string): { valid: boolean; error?: string; errorPosition?: number } {
    try {
        JSON.parse(input);
        return { valid: true };
    } catch (error) {
        if (error instanceof SyntaxError) {
            const match = error.message.match(/position (\d+)/);
            return {
                valid: false,
                error: error.message,
                errorPosition: match ? parseInt(match[1], 10) : undefined,
            };
        }
        return { valid: false, error: "Invalid JSON" };
    }
}

export function jsonToCsv(input: string): ConversionResult {
    try {
        const parsed = JSON.parse(input);

        if (!Array.isArray(parsed)) {
            return { success: false, result: "", error: "JSON must be an array of objects" };
        }

        if (parsed.length === 0) {
            return { success: true, result: "" };
        }

        const headers = Object.keys(parsed[0]);
        const csvRows = [headers.join(",")];

        for (const row of parsed) {
            const values = headers.map((header) => {
                const value = row[header];
                if (value === null || value === undefined) return "";
                if (typeof value === "object") return JSON.stringify(value);
                const stringValue = String(value);
                // Escape quotes and wrap in quotes if contains comma or quote
                if (stringValue.includes(",") || stringValue.includes('"') || stringValue.includes("\n")) {
                    return `"${stringValue.replace(/"/g, '""')}"`;
                }
                return stringValue;
            });
            csvRows.push(values.join(","));
        }

        return { success: true, result: csvRows.join("\n") };
    } catch (error) {
        return {
            success: false,
            result: "",
            error: error instanceof Error ? error.message : "Failed to convert",
        };
    }
}

export function jsonToYaml(input: string): ConversionResult {
    try {
        const parsed = JSON.parse(input);
        const yaml = YAML.stringify(parsed);
        return { success: true, result: yaml };
    } catch (error) {
        return {
            success: false,
            result: "",
            error: error instanceof Error ? error.message : "Failed to convert",
        };
    }
}

export function jsonToTypeScript(input: string, interfaceName: string = "Root"): ConversionResult {
    try {
        const parsed = JSON.parse(input);
        const result = generateTypeScriptInterface(parsed, interfaceName);
        return { success: true, result };
    } catch (error) {
        return {
            success: false,
            result: "",
            error: error instanceof Error ? error.message : "Failed to convert",
        };
    }
}

function generateTypeScriptInterface(obj: unknown, name: string, indent: string = ""): string {
    if (obj === null) return `${indent}type ${name} = null;\n`;
    if (typeof obj !== "object") return `${indent}type ${name} = ${typeof obj};\n`;

    if (Array.isArray(obj)) {
        if (obj.length === 0) {
            return `${indent}type ${name} = unknown[];\n`;
        }
        const itemType = typeof obj[0] === "object" && obj[0] !== null
            ? `${name}Item`
            : getPrimitiveType(obj[0]);

        let result = `${indent}type ${name} = ${itemType}[];\n`;
        if (typeof obj[0] === "object" && obj[0] !== null) {
            result = generateTypeScriptInterface(obj[0], `${name}Item`, indent) + "\n" + result;
        }
        return result;
    }

    const lines: string[] = [`${indent}interface ${name} {`];
    for (const [key, value] of Object.entries(obj as Record<string, unknown>)) {
        const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key) ? key : `"${key}"`;
        const valueType = getTypeString(value);
        lines.push(`${indent}  ${safeKey}: ${valueType};`);
    }
    lines.push(`${indent}}`);
    return lines.join("\n");
}

function getTypeString(value: unknown): string {
    if (value === null) return "null";
    if (value === undefined) return "undefined";
    if (Array.isArray(value)) {
        if (value.length === 0) return "unknown[]";
        return `${getTypeString(value[0])}[]`;
    }
    if (typeof value === "object") return "Record<string, unknown>";
    return typeof value;
}

function getPrimitiveType(value: unknown): string {
    if (value === null) return "null";
    return typeof value;
}
