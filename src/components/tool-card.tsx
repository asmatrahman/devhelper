import Link from "next/link";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";

interface ToolCardProps {
    title: string;
    description: string;
    href: string;
    icon: IconSvgElement;
}

export function ToolCard({ title, description, href, icon }: ToolCardProps) {
    return (
        <Link href={href} className="group block">
            <Card className="h-full transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">
                <CardHeader>
                    <div className="mb-3 flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <HugeiconsIcon icon={icon} className="size-6" />
                    </div>
                    <CardTitle className="text-lg">{title}</CardTitle>
                    <CardDescription className="text-sm">{description}</CardDescription>
                </CardHeader>
            </Card>
        </Link>
    );
}
