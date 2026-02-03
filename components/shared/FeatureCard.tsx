"use client"

import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
    icon: LucideIcon;
    title: string;
    description: string;
    index?: number;
    className?: string;
}

const FeatureCard = ({ icon: Icon, title, description, index = 0, className }: FeatureCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className={cn(
                "group bg-card border border-border p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500",
                className
            )}
        >
            <div className="w-14 h-14 bg-accent/10 group-hover:bg-accent/20 flex items-center justify-center mb-6 transition-colors duration-300 rounded-xl">
                <Icon className="w-7 h-7 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors duration-300">
                {title}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
                {description}
            </p>
        </motion.div>
    );
};

export default FeatureCard;
