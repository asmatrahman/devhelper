export interface PasswordOptions {
    length: number;
    uppercase: boolean;
    lowercase: boolean;
    numbers: boolean;
    symbols: boolean;
    excludeAmbiguous: boolean;
}

export interface PasswordResult {
    password: string;
    strength: PasswordStrength;
    entropy: number;
}

export interface PasswordStrength {
    score: 0 | 1 | 2 | 3 | 4;
    label: "Very Weak" | "Weak" | "Fair" | "Strong" | "Very Strong";
    color: string;
}

const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-=[]{}|;:,.<>?";
const AMBIGUOUS = "0O1lI";

export const defaultPasswordOptions: PasswordOptions = {
    length: 16,
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
    excludeAmbiguous: false,
};

export function generatePassword(options: PasswordOptions = defaultPasswordOptions): PasswordResult {
    let charset = "";

    if (options.uppercase) charset += UPPERCASE;
    if (options.lowercase) charset += LOWERCASE;
    if (options.numbers) charset += NUMBERS;
    if (options.symbols) charset += SYMBOLS;

    if (options.excludeAmbiguous) {
        charset = charset.split("").filter((c) => !AMBIGUOUS.includes(c)).join("");
    }

    if (charset.length === 0) {
        charset = LOWERCASE; // Fallback
    }

    const password = Array.from(
        crypto.getRandomValues(new Uint32Array(options.length)),
        (n) => charset[n % charset.length]
    ).join("");

    return {
        password,
        strength: calculateStrength(password),
        entropy: calculateEntropy(password, charset.length),
    };
}

export function generateBulkPasswords(count: number, options: PasswordOptions): PasswordResult[] {
    const safeCount = Math.min(Math.max(1, count), 100);
    return Array.from({ length: safeCount }, () => generatePassword(options));
}

export function calculateStrength(password: string): PasswordStrength {
    let score = 0;

    // Length scoring
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (password.length >= 16) score++;

    // Character variety
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;

    // Patterns (negative)
    if (/(.)\1{2,}/.test(password)) score--; // Repeated characters
    if (/^[a-zA-Z]+$/.test(password)) score--; // Only letters
    if (/^[0-9]+$/.test(password)) score--; // Only numbers

    // Normalize to 0-4
    const normalizedScore = Math.max(0, Math.min(4, Math.floor(score / 2))) as 0 | 1 | 2 | 3 | 4;

    const labels: Record<number, PasswordStrength["label"]> = {
        0: "Very Weak",
        1: "Weak",
        2: "Fair",
        3: "Strong",
        4: "Very Strong",
    };

    const colors: Record<number, string> = {
        0: "#ef4444",
        1: "#f97316",
        2: "#eab308",
        3: "#22c55e",
        4: "#10b981",
    };

    return {
        score: normalizedScore,
        label: labels[normalizedScore],
        color: colors[normalizedScore],
    };
}

export function calculateEntropy(password: string, charsetSize: number): number {
    return Math.round(password.length * Math.log2(charsetSize));
}

export function checkPasswordStrength(password: string): PasswordStrength {
    return calculateStrength(password);
}
