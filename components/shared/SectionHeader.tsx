"use client"

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    badge?: string;
    centered?: boolean;
    className?: string;
    light?: boolean;
}

const SectionHeader = ({
    title,
    subtitle,
    badge,
    centered = true,
    className,
    light = false
}: SectionHeaderProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={cn(
                "mb-12 md:mb-16 space-y-4",
                centered && "text-center mx-auto max-w-3xl",
                className
            )}
        >
            {badge && (
                <div className={cn(
                    "flex items-center gap-4",
                    centered ? "justify-center" : "justify-start"
                )}>
                    <div className="w-12 h-[2px] bg-accent" />
                    <span className="text-accent text-sm font-medium tracking-widest uppercase">
                        {badge}
                    </span>
                    {centered && <div className="w-12 h-[2px] bg-accent" />}
                </div>
            )}

            <h2 className={cn(
                "text-3xl md:text-4xl lg:text-5xl font-bold leading-tight",
                light ? "text-white" : "text-foreground"
            )}>
                {title}
            </h2>

            {subtitle && (
                <p className={cn(
                    "text-lg leading-relaxed",
                    light ? "text-white/80" : "text-muted-foreground"
                )}>
                    {subtitle}
                </p>
            )}
        </motion.div>
    );
};

export default SectionHeader;
