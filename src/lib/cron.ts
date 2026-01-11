export interface CronParts {
    minute: string;
    hour: string;
    dayOfMonth: string;
    month: string;
    dayOfWeek: string;
}

export const defaultCron: CronParts = {
    minute: "*",
    hour: "*",
    dayOfMonth: "*",
    month: "*",
    dayOfWeek: "*",
};

export function buildCronString(parts: CronParts): string {
    return `${parts.minute} ${parts.hour} ${parts.dayOfMonth} ${parts.month} ${parts.dayOfWeek}`;
}

export function parseCronString(cron: string): CronParts | null {
    const parts = cron.trim().split(/\s+/);
    if (parts.length !== 5) return null;
    return { minute: parts[0], hour: parts[1], dayOfMonth: parts[2], month: parts[3], dayOfWeek: parts[4] };
}

export function describeCron(parts: CronParts): string {
    const descriptions: string[] = [];
    if (parts.minute === "*") descriptions.push("Every minute");
    else if (parts.minute.includes("/")) descriptions.push(`Every ${parts.minute.split("/")[1]} minutes`);
    else descriptions.push(`At minute ${parts.minute}`);

    if (parts.hour !== "*") {
        if (parts.hour.includes("/")) descriptions.push(`every ${parts.hour.split("/")[1]} hours`);
        else { const h = parseInt(parts.hour); descriptions.push(`at ${h > 12 ? h - 12 : h}:00 ${h >= 12 ? "PM" : "AM"}`); }
    }
    if (parts.dayOfMonth !== "*") descriptions.push(`on day ${parts.dayOfMonth}`);
    if (parts.month !== "*") descriptions.push(`in month ${parts.month}`);
    if (parts.dayOfWeek !== "*") {
        const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        descriptions.push(`on ${days[parseInt(parts.dayOfWeek)] || parts.dayOfWeek}`);
    }
    return descriptions.join(", ");
}

export const cronPresets = [
    { label: "Every minute", value: "* * * * *" },
    { label: "Every hour", value: "0 * * * *" },
    { label: "Every day at midnight", value: "0 0 * * *" },
    { label: "Every day at noon", value: "0 12 * * *" },
    { label: "Every Monday", value: "0 0 * * 1" },
    { label: "Every weekday", value: "0 0 * * 1-5" },
    { label: "Every weekend", value: "0 0 * * 0,6" },
    { label: "First of month", value: "0 0 1 * *" },
    { label: "Every 15 minutes", value: "*/15 * * * *" },
    { label: "Every 6 hours", value: "0 */6 * * *" },
];

export function validateCronPart(value: string, type: keyof CronParts): boolean {
    if (value === "*") return true;
    const ranges: Record<keyof CronParts, [number, number]> = {
        minute: [0, 59], hour: [0, 23], dayOfMonth: [1, 31], month: [1, 12], dayOfWeek: [0, 6],
    };
    const [min, max] = ranges[type];
    if (value.includes("/")) { const [, step] = value.split("/"); return !isNaN(parseInt(step)) && parseInt(step) > 0; }
    if (value.includes("-")) { const [s, e] = value.split("-").map(Number); return s >= min && e <= max && s <= e; }
    if (value.includes(",")) return value.split(",").every(v => validateCronPart(v.trim(), type));
    const num = parseInt(value);
    return !isNaN(num) && num >= min && num <= max;
}
