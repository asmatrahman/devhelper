"use client";

import { CopyButton } from "./copy-button";

interface JsonViewerProps {
    data: unknown;
    title?: string;
    className?: string;
}

export function JsonViewer({ data, title, className }: JsonViewerProps) {
    const jsonString = JSON.stringify(data, null, 2);

    return (
        <div className={className}>
            {title && (
                <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
                    <CopyButton text={jsonString} size="sm" />
                </div>
            )}
            <pre className="overflow-auto rounded-lg border bg-muted/50 p-4 text-sm">
                <code className="font-mono text-foreground">{jsonString}</code>
            </pre>
        </div>
    );
}
