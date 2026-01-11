"use client";

import { useState, useEffect, useMemo } from "react";
import { ToolCard } from "@/components/tool-card";
import { Input } from "@/components/ui/input";
import {
    Key01Icon, TextIcon, GridIcon, Clock01Icon, TextAlignLeftIcon, Search01Icon, CommandIcon,
    QrCodeIcon, BarCode01Icon, CodeIcon, ArrowDataTransferHorizontalIcon, Link01Icon,
    LockPasswordIcon, PasswordValidationIcon, ComputerIcon, GitCompareIcon, GitBranchIcon,
    File01Icon, Calendar01Icon, SourceCodeIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const toolCategories = [
    {
        name: "Encoding & Identity",
        tools: [
            { title: "QR Code Generator", description: "Generate QR codes for text, URLs, WiFi, contacts.", href: "/tools/qr", icon: QrCodeIcon },
            { title: "Barcode Generator", description: "Create Code128, EAN-13, UPC barcodes.", href: "/tools/barcode", icon: BarCode01Icon },
            { title: "Base64 Tool", description: "Encode and decode Base64 strings.", href: "/tools/base64", icon: TextIcon },
            { title: "UUID Generator", description: "Generate UUID v4 identifiers. Bulk up to 100.", href: "/tools/uuid", icon: GridIcon },
        ],
    },
    {
        name: "JWT Tools",
        tools: [
            { title: "JWT Decoder", description: "Decode and inspect JSON Web Tokens.", href: "/tools/jwt", icon: Key01Icon },
            { title: "JWT Editor", description: "Edit and re-encode JWTs with time helpers.", href: "/tools/jwt-editor", icon: Key01Icon },
        ],
    },
    {
        name: "JSON Tools",
        tools: [
            { title: "JSON Formatter", description: "Pretty print, minify, validate JSON.", href: "/tools/json-formatter", icon: CodeIcon },
            { title: "JSON Converter", description: "Convert JSON to CSV, YAML, TypeScript.", href: "/tools/json-converter", icon: ArrowDataTransferHorizontalIcon },
            { title: "JSON Diff", description: "Compare two JSON objects.", href: "/tools/json-diff", icon: GitCompareIcon },
        ],
    },
    {
        name: "Security",
        tools: [
            { title: "Hash Generator", description: "SHA-256, SHA-512, MD5 hashes.", href: "/tools/hash", icon: LockPasswordIcon },
            { title: "Password Tools", description: "Generate passwords, check strength.", href: "/tools/password", icon: PasswordValidationIcon },
        ],
    },
    {
        name: "API & Backend",
        tools: [
            { title: "CURL → Fetch", description: "Convert curl to fetch/axios.", href: "/tools/curl-converter", icon: ArrowDataTransferHorizontalIcon },
            { title: "HTTP Status", description: "Explore HTTP status codes.", href: "/tools/http-status", icon: ComputerIcon },
        ],
    },
    {
        name: "Web Utilities",
        tools: [
            { title: "URL Tools", description: "Encode, decode, parse URLs.", href: "/tools/url", icon: Link01Icon },
            { title: "Timestamp Converter", description: "Unix timestamps to dates.", href: "/tools/timestamp", icon: Clock01Icon },
            { title: "Regex Tester", description: "Test regex with highlighting.", href: "/tools/regex", icon: TextAlignLeftIcon },
        ],
    },
    {
        name: "Time & Logic",
        tools: [
            { title: "Cron Builder", description: "Build cron expressions visually.", href: "/tools/cron", icon: Clock01Icon },
            { title: "Date Calculator", description: "Date differences, add/subtract.", href: "/tools/date-calculator", icon: Calendar01Icon },
        ],
    },
    {
        name: "DevOps",
        tools: [
            { title: ".env Generator", description: "Create environment files.", href: "/tools/env-generator", icon: File01Icon },
            { title: ".gitignore Generator", description: "Generate .gitignore with presets.", href: "/tools/gitignore", icon: GitBranchIcon },
            { title: "Code Cleaner", description: "Remove console.log, comments.", href: "/tools/code-cleaner", icon: SourceCodeIcon },
        ],
    },
];

const allTools = toolCategories.flatMap((c) => c.tools);

export default function HomePage() {
    const [search, setSearch] = useState("");
    const filteredCategories = useMemo(() => {
        if (!search.trim()) return toolCategories;
        const q = search.toLowerCase();
        return toolCategories
            .map((c) => ({ ...c, tools: c.tools.filter((t) => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q)) }))
            .filter((c) => c.tools.length > 0);
    }, [search]);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
                e.preventDefault();
                document.getElementById("search-input")?.focus();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    return (
        <div className="min-h-screen bg-background">
            <header className="border-b bg-linear-to-b from-primary/5 to-transparent">
                <div className="mx-auto max-w-6xl px-4 py-12 text-center">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm text-primary">
                        <HugeiconsIcon icon={CommandIcon} className="size-4" />
                        <span>Privacy-first • Offline-ready • No tracking</span>
                    </div>
                    <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">
                        Developer Daily <span className="bg-linear-to-r from-primary to-primary/60 bg-clip-text text-transparent">Helpers</span>
                    </h1>
                    <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
                        {allTools.length} tools for your dev workflow. QR codes, JWT, JSON, cron, and more — all in your browser.
                    </p>
                    <div className="relative mx-auto max-w-md">
                        <HugeiconsIcon icon={Search01Icon} className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
                        <Input id="search-input" type="text" placeholder='Search tools... (Press "/" to focus)' value={search} onChange={(e) => setSearch(e.target.value)} className="h-12 pl-10 text-base" />
                    </div>
                </div>
            </header>
            <main className="mx-auto max-w-6xl px-4 py-12">
                {filteredCategories.map((category) => (
                    <section key={category.name} className="mb-10">
                        <h2 className="mb-4 text-lg font-semibold">{category.name}</h2>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {category.tools.map((tool) => (
                                <ToolCard key={tool.href} title={tool.title} description={tool.description} href={tool.href} icon={tool.icon} />
                            ))}
                        </div>
                    </section>
                ))}
                {filteredCategories.length === 0 && <div className="py-12 text-center text-muted-foreground"><p>No tools found matching &quot;{search}&quot;</p></div>}
            </main>
            <footer className="border-t py-8">
                <div className="mx-auto max-w-6xl px-4 text-center text-sm text-muted-foreground">
                    <p>Built with 💜 for developers. Runs 100% in your browser.</p>
                </div>
            </footer>
        </div>
    );
}