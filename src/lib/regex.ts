export interface RegexFlags {
    global: boolean;
    ignoreCase: boolean;
    multiline: boolean;
    dotAll: boolean;
    unicode: boolean;
}

export interface RegexMatch {
    match: string;
    index: number;
    length: number;
    groups?: Record<string, string>;
}

export interface RegexResult {
    success: boolean;
    matches: RegexMatch[];
    matchCount: number;
    error?: string;
}

export const defaultFlags: RegexFlags = {
    global: true,
    ignoreCase: false,
    multiline: false,
    dotAll: false,
    unicode: false,
};

export function flagsToString(flags: RegexFlags): string {
    let str = "";
    if (flags.global) str += "g";
    if (flags.ignoreCase) str += "i";
    if (flags.multiline) str += "m";
    if (flags.dotAll) str += "s";
    if (flags.unicode) str += "u";
    return str;
}

export function testRegex(pattern: string, testString: string, flags: RegexFlags): RegexResult {
    if (!pattern) {
        return { success: true, matches: [], matchCount: 0 };
    }

    try {
        const flagStr = flagsToString(flags);
        const regex = new RegExp(pattern, flagStr);
        const matches: RegexMatch[] = [];

        if (flags.global) {
            let match: RegExpExecArray | null;
            while ((match = regex.exec(testString)) !== null) {
                matches.push({
                    match: match[0],
                    index: match.index,
                    length: match[0].length,
                    groups: match.groups,
                });
                // Prevent infinite loops for zero-length matches
                if (match[0].length === 0) {
                    regex.lastIndex++;
                }
            }
        } else {
            const match = regex.exec(testString);
            if (match) {
                matches.push({
                    match: match[0],
                    index: match.index,
                    length: match[0].length,
                    groups: match.groups,
                });
            }
        }

        return {
            success: true,
            matches,
            matchCount: matches.length,
        };
    } catch (error) {
        return {
            success: false,
            matches: [],
            matchCount: 0,
            error: error instanceof Error ? error.message : "Invalid regular expression",
        };
    }
}

export function escapeRegex(str: string): string {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
