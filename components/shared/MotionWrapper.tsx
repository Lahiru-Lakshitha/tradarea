"use client"

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface MotionWrapperProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    duration?: number;
    viewportOnce?: boolean;
}

const MotionWrapper = ({
    children,
    className,
    delay = 0,
    duration = 0.5,
    viewportOnce = true
}: MotionWrapperProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: viewportOnce }}
            transition={{ duration, delay }}
            className={cn(className)}
        >
            {children}
        </motion.div>
    );
};

export default MotionWrapper;
