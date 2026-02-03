"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
// import { categories } from "@/lib/products"; // REMOVED: Static import
import ThemeToggle from "@/components/layout/ThemeToggle";
import logoImage from "@/assets/logo.png";
import { useTheme } from "next-themes";
import { Category } from "@prisma/client";

interface HeaderProps {
    categories: Category[];
}

const Header = ({ categories = [] }: HeaderProps) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProductsMenuOpen, setIsProductsMenuOpen] = useState(false);
    const [mobileProductsOpen, setMobileProductsOpen] = useState(false);

    const pathname = usePathname();
    const { theme } = useTheme();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
        setIsProductsMenuOpen(false);
        setMobileProductsOpen(false);
    }, [pathname]);

    useEffect(() => {
        document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [isMobileMenuOpen]);

    const navLinks = [
        { name: "HOME", href: "/" },
        { name: "PRODUCTS", href: "/products", hasMegaMenu: true },
        { name: "ABOUT US", href: "/about" },
        { name: "WHY US", href: "/why-us" },

        { name: "CONTACT", href: "/contact" },
    ];

    // const officeCategories = categories.filter((c) => c.type === "office-it"); // REMOVED: Static filter

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname.startsWith(href);
    };

    const isTransparentPage =
        pathname === "/" ||
        pathname === "/products" ||
        pathname === "/about" ||
        pathname === "/why-us" ||

        pathname === "/contact";

    const showSolidHeader = isScrolled || !isTransparentPage;

    const logoFilter = showSolidHeader
        ? theme === "dark"
            ? "brightness-0 invert"
            : ""
        : "brightness-0 invert";

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${showSolidHeader
                ? "bg-background/95 backdrop-blur-xl shadow-lg border-b border-border/10"
                : "bg-transparent"
                }`}
        >
            <div className="container-enterprise">
                <div className="flex items-center justify-between h-16 md:h-20 lg:h-24">
                    {/* Logo */}
                    <Link href="/" className="relative z-10">
                        <Image
                            src={logoImage}
                            alt="Tradarea - A Business Passion"
                            className={`h-8 md:h-10 lg:h-12 w-auto transition-all duration-300 ${logoFilter}`}
                            width={200}
                            height={50}
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <div
                                key={link.name}
                                className="relative"
                                onMouseEnter={() =>
                                    link.hasMegaMenu && setIsProductsMenuOpen(true)
                                }
                                onMouseLeave={() =>
                                    link.hasMegaMenu && setIsProductsMenuOpen(false)
                                }
                            >
                                <Link
                                    href={link.href}
                                    className={`flex items-center gap-1 px-4 py-2.5 text-sm font-medium transition-all duration-300 relative group ${showSolidHeader
                                        ? isActive(link.href)
                                            ? "text-accent"
                                            : "text-foreground hover:text-accent"
                                        : isActive(link.href)
                                            ? "text-accent"
                                            : "text-white hover:text-white/80"
                                        }`}
                                >
                                    {link.name}
                                    {link.hasMegaMenu && (
                                        <ChevronDown
                                            className={`w-4 h-4 transition-transform duration-300 ${isProductsMenuOpen ? "rotate-180" : ""
                                                }`}
                                        />
                                    )}
                                    <span
                                        className={`absolute bottom-0 left-4 right-4 h-0.5 bg-accent transition-all duration-300 origin-left ${isActive(link.href)
                                            ? "scale-x-100"
                                            : "scale-x-0 group-hover:scale-x-100"
                                            }`}
                                    />
                                </Link>

                                {/* Products Dropdown */}
                                {link.hasMegaMenu && (
                                    <div
                                        className={`absolute top-full left-0 pt-2 transition-all duration-300 w-64 ${isProductsMenuOpen
                                            ? "opacity-100 visible translate-y-0"
                                            : "opacity-0 invisible -translate-y-2"
                                            }`}
                                    >
                                        <div className="bg-card/95 backdrop-blur-xl border border-border shadow-xl rounded-xl overflow-hidden p-1">
                                            <ul className="flex flex-col">
                                                {categories.map((item) => (
                                                    <li key={item.id}>
                                                        <Link
                                                            href={`/products?category=${item.slug}`}
                                                            className="flex items-center justify-between px-4 py-3 text-sm text-foreground hover:text-accent hover:bg-accent/5 rounded-lg transition-colors group/item"
                                                            onClick={() => setIsProductsMenuOpen(false)}
                                                        >
                                                            {item.name}
                                                            <ChevronRight className="w-4 h-4 opacity-0 group-hover/item:opacity-100 -translate-x-2 group-hover/item:translate-x-0 transition-all" />
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden lg:flex items-center gap-4">
                        <ThemeToggle
                            className={
                                showSolidHeader ? "text-foreground" : "text-white"
                            }
                        />

                        <Button
                            asChild
                            variant={showSolidHeader ? "default" : "ghost"}
                            className={`h-12 px-8 text-base font-semibold shadow-lg transition-all duration-300 rounded-full ${showSolidHeader
                                ? "bg-accent hover:bg-accent/90 text-white border-0"
                                : "bg-white/10 border border-white/40 text-white backdrop-blur-md hover:bg-accent hover:border-accent hover:text-white"
                                }`}
                        >
                            <Link href="/contact">Contact Sales</Link>
                        </Button>
                    </div>

                    {/* Mobile Actions */}
                    <div className="flex lg:hidden items-center gap-2">
                        <ThemeToggle
                            className={showSolidHeader ? "text-foreground" : "text-white"}
                        />
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className={`p-2 transition-colors ${showSolidHeader ? "text-foreground" : "text-white"
                                }`}
                            aria-label="Toggle menu"
                        >
                            {isMobileMenuOpen ? (
                                <X className="w-6 h-6" />
                            ) : (
                                <Menu className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={`lg:hidden fixed inset-0 top-0 bg-background z-40 transition-all duration-300 ${isMobileMenuOpen
                    ? "opacity-100 visible"
                    : "opacity-0 invisible pointer-events-none"
                    }`}
            >
                <nav className="h-full overflow-y-auto pb-20 pt-24">
                    <div className="container-enterprise py-4">
                        {navLinks.map((link) =>
                            link.hasMegaMenu ? (
                                <div key={link.name} className="border-b border-border">
                                    <button
                                        onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                                        className="w-full flex items-center justify-between py-4 px-2 text-lg font-medium"
                                    >
                                        {link.name}
                                        <ChevronRight
                                            className={`w-5 h-5 transition-transform ${mobileProductsOpen ? "rotate-90" : ""
                                                }`}
                                        />
                                    </button>

                                    <div
                                        className={`overflow-hidden transition-all ${mobileProductsOpen
                                            ? "max-h-[500px] opacity-100"
                                            : "max-h-0 opacity-0"
                                            }`}
                                    >
                                        <div className="pb-4 pl-4 space-y-2">
                                            {categories.map((cat) => (
                                                <Link
                                                    key={cat.id}
                                                    href={`/products?category=${cat.slug}`}
                                                    className="block py-2 text-sm hover:text-accent"
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                >
                                                    {cat.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="block py-4 px-2 text-lg font-medium border-b border-border"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            )
                        )}

                        <div className="pt-6">
                            <Button
                                asChild
                                size="lg"
                                className="w-full bg-accent hover:bg-accent/90 text-white"
                            >
                                <Link href="/contact">Contact Sales</Link>
                            </Button>
                        </div>
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Header;
