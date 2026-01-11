import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";

interface ToolLayoutProps {
    title: string;
    description: string;
    icon: IconSvgElement;
    children: React.ReactNode;
}

export function ToolLayout({ title, description, icon, children }: ToolLayoutProps) {
    return (
        <div className="min-h-screen bg-background">
            <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur-sm">
                <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-4">
                    <Link href="/">
                        <Button variant="outline" size="icon">
                            <HugeiconsIcon icon={ArrowLeft01Icon} className="size-4" />

                        </Button>
                    </Link>
                    <div className="flex items-center gap-3">
                        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <HugeiconsIcon icon={icon} className="size-5" />
                        </div>
                        <div>
                            <h1 className="text-lg font-semibold">{title}</h1>
                            <p className="text-sm text-muted-foreground">{description}</p>
                        </div>
                    </div>
                </div>
            </header>
            <main className="mx-auto max-w-5xl px-4 py-8">
                {children}
            </main>
        </div>
    );
}
