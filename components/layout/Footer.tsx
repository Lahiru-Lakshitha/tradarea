import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, Linkedin, Facebook, Twitter, Youtube, Instagram } from 'lucide-react';
import logoImage from '@/assets/logo.png';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-[hsl(222,47%,11%)] text-white">
            {/* Main Footer */}
            <div className="container-enterprise py-12 md:py-16 lg:py-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {/* Company Info */}
                    <div className="space-y-4 sm:col-span-2 lg:col-span-1">
                        <Link href="/" className="inline-block">
                            <Image
                                src={logoImage}
                                alt="Tradarea - A Business Passion"
                                className="h-10 w-auto brightness-0 invert"
                                width={200}
                                height={50}
                            />
                        </Link>
                        <p className="text-white/70 leading-relaxed text-sm md:text-base">
                            A leading B2B supplier of security seals and office solutions in Sri Lanka.
                            Trusted by logistics, manufacturing, and corporate clients nationwide.
                        </p>
                        <div className="flex gap-3">
                            <a href="#" className="w-10 h-10 bg-white/10 hover:bg-accent/50 flex items-center justify-center rounded-lg transition-colors">
                                <Linkedin className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white/10 hover:bg-accent/50 flex items-center justify-center rounded-lg transition-colors">
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white/10 hover:bg-accent/50 flex items-center justify-center rounded-lg transition-colors">
                                <Twitter className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white/10 hover:bg-accent/50 flex items-center justify-center rounded-lg transition-colors">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white/10 hover:bg-accent/50 flex items-center justify-center rounded-lg transition-colors">
                                <Youtube className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="space-y-4">
                        <h4 className="text-base font-semibold">Quick Links</h4>
                        <nav className="space-y-2">
                            {[
                                { name: 'Home', href: '/' },
                                { name: 'Products', href: '/products' },
                                { name: 'About Us', href: '/about' },
                                { name: 'Why Choose Us', href: '/why-us' },
                                { name: 'Careers', href: '/careers' },
                                { name: 'Contact', href: '/contact' },
                            ].map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    className="block text-white/70 hover:text-accent transition-colors text-sm md:text-base"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Products */}
                    <div className="space-y-4">
                        <h4 className="text-base font-semibold">Products</h4>
                        <nav className="space-y-2">
                            {[
                                { name: 'Security Seals', href: '/products?category=security-seals' },
                                { name: 'Automatic Air Fresheners', href: '/products?category=air-fresheners' },
                                { name: 'Toner Cartridges', href: '/products?category=toner-cartridges' },
                                { name: 'Thermal Paper', href: '/products?category=thermal-paper' },
                                { name: 'Pre-Ink Rubber Stamp', href: '/products?category=pre-ink-rubber-stamp' },
                                { name: 'UPS', href: '/products?category=ups' },
                                { name: 'Wrist Bands', href: '/products?category=wrist-bands' },
                            ].map((product) => (
                                <Link
                                    key={product.name}
                                    href={product.href}
                                    className="block text-white/70 hover:text-accent transition-colors text-sm md:text-base"
                                >
                                    {product.name}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* Contact */}
                    <div className="space-y-4">
                        <h4 className="text-base font-semibold">Contact Us</h4>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                                <p className="text-white/70 text-sm md:text-base">
                                    Dudley Senanayake Mawatha,<br />
                                    Castle Street, Colombo 08,<br />
                                    Sri Lanka
                                </p>
                            </div>
                            <a href="tel:+94117850750" className="flex items-center gap-3 text-white/70 hover:text-accent transition-colors text-sm md:text-base">
                                <Phone className="w-5 h-5 text-accent flex-shrink-0" />
                                +94 11 785 0750
                            </a>
                            <a href="mailto:info@tradarealk.com" className="flex items-center gap-3 text-white/70 hover:text-accent transition-colors text-sm md:text-base">
                                <Mail className="w-5 h-5 text-accent flex-shrink-0" />
                                info@tradarealk.com
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="container-enterprise py-4 md:py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-xs md:text-sm text-white/60">
                        <p>&copy; {currentYear} Tradarea (Pvt) Ltd. All rights reserved.</p>
                        <div className="flex gap-4 md:gap-6">
                            <Link href="/contact" className="hover:text-accent transition-colors">Privacy Policy</Link>
                            <Link href="/contact" className="hover:text-accent transition-colors">Terms of Service</Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
