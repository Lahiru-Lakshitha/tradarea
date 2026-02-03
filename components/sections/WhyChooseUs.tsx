"use client"

import Link from 'next/link';
import { ArrowRight, Shield, Fingerprint, Palette, Lock, Truck, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SectionWrapper from '@/components/shared/SectionWrapper';
import SectionHeader from '@/components/shared/SectionHeader';
import FeatureCard from '@/components/shared/FeatureCard';

const features = [
    {
        icon: Shield,
        title: 'Certified Quality',
        description: 'All products meet ISO 17712:2013 and international security standards.',
    },
    {
        icon: Fingerprint,
        title: 'Unique Serial Numbers',
        description: 'Every seal has a unique, traceable serial number in our database.',
    },
    {
        icon: Palette,
        title: 'Custom Branding',
        description: 'Personalize seals with your logo, colors, and company name.',
    },
    {
        icon: Lock,
        title: 'Anti-Tamper Technology',
        description: 'Advanced tamper-evident features for maximum security.',
    },
    {
        icon: Truck,
        title: 'Reliable Supply Chain',
        description: 'Consistent stock availability with nationwide delivery.',
    },
    {
        icon: Award,
        title: 'Industry Expertise',
        description: '15+ years serving logistics, manufacturing, and corporate sectors.',
    },
];

const WhyChooseUs = () => {
    return (
        <SectionWrapper background="card" className="relative overflow-hidden border-y border-border">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5 pointer-events-none">
                <div className="absolute inset-0" style={{
                    backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
                    backgroundSize: '40px 40px',
                }} />
            </div>

            <SectionHeader
                title="The Tradarea Advantage"
                subtitle="We combine quality products, reliable service, and industry expertise to deliver exceptional value."
                badge="Why Choose Us"
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {features.map((feature, index) => (
                    <FeatureCard
                        key={index}
                        icon={feature.icon}
                        title={feature.title}
                        description={feature.description}
                        index={index}
                        className="bg-muted hover:bg-accent/5 hover:border-accent/30"
                    />
                ))}
            </div>

            <div className="text-center mt-12">
                <Button
                    asChild
                    variant="default"
                    size="lg"
                    className="shadow-glow hover:shadow-glow-lg bg-accent hover:bg-accent/90 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-gray-100"
                >
                    <Link href="/why-us">
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                </Button>
            </div>
        </SectionWrapper>
    );
};

export default WhyChooseUs;

