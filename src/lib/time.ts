export type TimeUnit = "seconds" | "milliseconds";

export interface TimestampResult {
    unix: number;
    unixMs: number;
    iso: string;
    local: string;
    utc: string;
    relative: string;
}

export function getCurrentTimestamp(): TimestampResult {
    return parseTimestamp(Date.now(), "milliseconds");
}

export function parseTimestamp(value: number, unit: TimeUnit): TimestampResult {
    const ms = unit === "seconds" ? value * 1000 : value;
    const date = new Date(ms);

    if (isNaN(date.getTime())) {
        throw new Error("Invalid timestamp");
    }

    return {
        unix: Math.floor(ms / 1000),
        unixMs: ms,
        iso: date.toISOString(),
        local: date.toLocaleString(),
        utc: date.toUTCString(),
        relative: getRelativeTime(date),
    };
}

export function parseDate(dateString: string): TimestampResult | null {
    const date = new Date(dateString);

    if (isNaN(date.getTime())) {
        return null;
    }

    const ms = date.getTime();
    return {
        unix: Math.floor(ms / 1000),
        unixMs: ms,
        iso: date.toISOString(),
        local: date.toLocaleString(),
        utc: date.toUTCString(),
        relative: getRelativeTime(date),
    };
}

function getRelativeTime(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHour = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHour / 24);

    const isFuture = diffMs < 0;
    const abs = (n: number) => Math.abs(n);

    if (abs(diffSec) < 60) {
        return isFuture ? "in a few seconds" : "just now";
    }
    if (abs(diffMin) < 60) {
        const m = abs(diffMin);
        return isFuture ? `in ${m} minute${m > 1 ? "s" : ""}` : `${m} minute${m > 1 ? "s" : ""} ago`;
    }
    if (abs(diffHour) < 24) {
        const h = abs(diffHour);
        return isFuture ? `in ${h} hour${h > 1 ? "s" : ""}` : `${h} hour${h > 1 ? "s" : ""} ago`;
    }
    const d = abs(diffDay);
    return isFuture ? `in ${d} day${d > 1 ? "s" : ""}` : `${d} day${d > 1 ? "s" : ""} ago`;
}

export function formatForInput(date: Date): string {
    const pad = (n: number) => n.toString().padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
