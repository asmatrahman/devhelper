export interface DiffChange {
    type: "added" | "removed" | "unchanged";
    path: string;
    oldValue?: unknown;
    newValue?: unknown;
}

export interface DiffResult {
    success: boolean;
    changes: DiffChange[];
    error?: string;
    summary: { added: number; removed: number; modified: number };
}

export function diffJson(json1: string, json2: string): DiffResult {
    try {
        const obj1 = JSON.parse(json1);
        const obj2 = JSON.parse(json2);
        const changes: DiffChange[] = [];
        compareObjects(obj1, obj2, "", changes);
        return {
            success: true, changes,
            summary: { added: changes.filter(c => c.type === "added").length, removed: changes.filter(c => c.type === "removed").length, modified: 0 },
        };
    } catch (e) {
        return { success: false, changes: [], error: e instanceof Error ? e.message : "Parse error", summary: { added: 0, removed: 0, modified: 0 } };
    }
}

function compareObjects(obj1: unknown, obj2: unknown, path: string, changes: DiffChange[]): void {
    const t1 = getType(obj1), t2 = getType(obj2);
    if (t1 !== t2) { changes.push({ type: "removed", path, oldValue: obj1 }); changes.push({ type: "added", path, newValue: obj2 }); return; }
    if (t1 === "object" && obj1 !== null && obj2 !== null) {
        const keys1 = Object.keys(obj1 as Record<string, unknown>);
        const keys2 = Object.keys(obj2 as Record<string, unknown>);
        const allKeys = new Set([...keys1, ...keys2]);
        for (const key of allKeys) {
            const newPath = path ? `${path}.${key}` : key;
            const v1 = (obj1 as Record<string, unknown>)[key], v2 = (obj2 as Record<string, unknown>)[key];
            if (!(key in (obj1 as Record<string, unknown>))) changes.push({ type: "added", path: newPath, newValue: v2 });
            else if (!(key in (obj2 as Record<string, unknown>))) changes.push({ type: "removed", path: newPath, oldValue: v1 });
            else compareObjects(v1, v2, newPath, changes);
        }
    } else if (t1 === "array") {
        const a1 = obj1 as unknown[], a2 = obj2 as unknown[];
        for (let i = 0; i < Math.max(a1.length, a2.length); i++) {
            const np = `${path}[${i}]`;
            if (i >= a1.length) changes.push({ type: "added", path: np, newValue: a2[i] });
            else if (i >= a2.length) changes.push({ type: "removed", path: np, oldValue: a1[i] });
            else compareObjects(a1[i], a2[i], np, changes);
        }
    } else if (obj1 !== obj2) { changes.push({ type: "removed", path, oldValue: obj1 }); changes.push({ type: "added", path, newValue: obj2 }); }
    else changes.push({ type: "unchanged", path, oldValue: obj1, newValue: obj2 });
}

function getType(v: unknown): string {
    if (v === null) return "null";
    if (Array.isArray(v)) return "array";
    return typeof v;
}

export function formatDiffValue(v: unknown): string {
    if (v === undefined) return "undefined";
    if (v === null) return "null";
    if (typeof v === "string") return `"${v}"`;
    if (typeof v === "object") return JSON.stringify(v);
    return String(v);
}
