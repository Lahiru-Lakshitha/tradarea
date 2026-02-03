import type { Metadata } from 'next';
import { Montserrat } from 'next/font/google';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

import PublicLayout from "@/components/layout/PublicLayout";

import { getCategories } from '@/lib/data';

const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-montserrat' });

export const metadata: Metadata = {
    title: 'TradArea - Secure Supply Chain Solutions',
    description: 'Premium supply chain solutions for enterprise.',
};

export const revalidate = 3600;

export default async function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const categories = await getCategories();

    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${montserrat.className} ${montserrat.variable}`}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="system"
                    enableSystem
                    disableTransitionOnChange
                >
                    <TooltipProvider>
                        <PublicLayout categories={categories}>
                            {children}
                        </PublicLayout>
                        <Toaster />
                        <Sonner />
                    </TooltipProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
