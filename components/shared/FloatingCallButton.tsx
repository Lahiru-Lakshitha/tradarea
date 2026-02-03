"use client";

import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

export const FloatingCallButton = () => {
    return (
        <div className="fixed bottom-6 right-6 z-50 print:hidden">
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <a href="tel:+94117850750" aria-label="Call Us">
                            <Button
                                size="icon"
                                className="h-14 w-14 rounded-full bg-accent text-white shadow-xl hover:bg-accent/90 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                            >
                                <Phone className="h-6 w-6" />
                                <span className="sr-only">Call Us</span>
                            </Button>
                        </a>
                    </TooltipTrigger>
                    <TooltipContent side="left" className="bg-foreground text-background font-medium">
                        <p>Call Us</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        </div>
    );
};
