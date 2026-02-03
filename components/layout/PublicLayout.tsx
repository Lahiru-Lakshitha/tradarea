"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { FloatingCallButton } from "@/components/shared/FloatingCallButton";

export default function PublicLayout({ children, categories = [] }: { children: React.ReactNode, categories?: any[] }) {
    const pathname = usePathname();
    const isAdmin = pathname?.startsWith("/admin");

    if (isAdmin) {
        return <>{children}</>;
    }

    return (
        <>
            <Header categories={categories} />
            {children}
            <Footer />
            <FloatingCallButton />
        </>
    );
}
