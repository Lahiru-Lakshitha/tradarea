"use client"

import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SectionWrapper from '@/components/shared/SectionWrapper';
import SectionHeader from '@/components/shared/SectionHeader';

const highlights = [
    'ISO 17712:2013 Certified Security Seals',
    'Unique Serial Numbering System',
    'Custom Branding & Logo Options',
    'Nationwide Distribution Network',
];

const stats = [
    { value: '18+', label: 'Years Experience' },
    { value: '500+', label: 'Corporate Clients' },
    { value: '100K+', label: 'Seals Delivered' },
    { value: '24/7', label: 'Support Available' },
];

const AboutPreview = () => {
    return (
        <SectionWrapper className="overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Content */}
                <div className="space-y-8">
                    <SectionHeader
                        title="Your Trusted B2B Supply Partner"
                        subtitle="Tradarea (Pvt) Ltd is a premier supplier of high-security seals and office solutions in Sri Lanka. We partner with logistics companies, manufacturers, and corporate clients to deliver certified products that meet international standards."
                        badge="About Tradarea"
                        centered={false}
                        className="mb-0"
                    />

                    {/* Highlights */}
                    <div className="grid sm:grid-cols-2 gap-4">
                        {highlights.map((item, index) => (
                            <div key={index} className="flex items-center gap-3">
                                <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                                <span className="text-foreground font-medium">{item}</span>
                            </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="flex flex-wrap gap-4 pt-4">
                        <Button asChild variant="default" size="lg" className="shadow-glow hover:shadow-glow-lg bg-accent hover:bg-accent/90 text-white">
                            <Link href="/about">
                                Learn More About Us
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Link>
                        </Button>
                        <Button asChild variant="outline" size="lg">
                            <Link href="/contact">Contact Our Team</Link>
                        </Button>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="relative">
                    <div className="grid grid-cols-2 gap-4">
                        {stats.map((stat, index) => (
                            <div
                                key={index}
                                className={`p-8 lg:p-10 rounded-xl ${index % 2 === 0 ? 'bg-accent text-white' : 'bg-muted text-foreground'
                                    } ${index === 1 || index === 3 ? 'lg:translate-y-8' : ''}`}
                            >
                                <div className="space-y-2">
                                    <span className={`text-4xl lg:text-5xl font-bold ${index % 2 === 0 ? 'text-white' : 'text-accent'
                                        }`}>
                                        {stat.value}
                                    </span>
                                    <p className={`text-sm lg:text-base font-medium tracking-wide ${index % 2 === 0 ? 'text-white/80' : 'text-muted-foreground'
                                        }`}>
                                        {stat.label}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Decorative Element */}
                    <div className="absolute -z-10 -right-8 -bottom-8 w-32 h-32 bg-accent/10" />
                </div>
            </div>
        </SectionWrapper>
    );
};

export default AboutPreview;
