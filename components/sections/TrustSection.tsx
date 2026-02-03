"use client"

import { Shield, Users, Truck, Fingerprint, Handshake, Award } from 'lucide-react';
import SectionWrapper from '@/components/shared/SectionWrapper';
import SectionHeader from '@/components/shared/SectionHeader';
import FeatureCard from '@/components/shared/FeatureCard';

const trustItems = [
    {
        icon: Shield,
        title: 'ISO Certified Products',
        description: 'All security seals meet ISO 17712:2013 high-security standards for global trade compliance.',
    },
    {
        icon: Users,
        title: 'Trusted by 500+ Corporates',
        description: 'Leading enterprises across logistics, manufacturing, and retail rely on our solutions.',
    },
    {
        icon: Truck,
        title: 'Nationwide Delivery',
        description: 'Fast, reliable delivery across Sri Lanka with dedicated logistics partnerships.',
    },
    {
        icon: Fingerprint,
        title: 'Serial Tracking System',
        description: 'Unique serial numbering and custom branding for complete supply chain visibility.',
    },
    {
        icon: Award,
        title: 'Enterprise Supply Partner',
        description: 'Dedicated account management and bulk pricing for corporate clients.',
    },
    {
        icon: Handshake,
        title: 'Long-Term Partnerships',
        description: 'We build lasting relationships, not just transactions. Your success is our priority.',
    },
];

const TrustSection = () => {
    return (
        <SectionWrapper background="muted">
            <SectionHeader
                title="Why Leading Businesses Choose Tradarea"
                subtitle="Enterprise-grade quality, reliability, and partnership that drives your business forward"
                badge="Why Trust Us"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                {trustItems.map((item, index) => (
                    <FeatureCard
                        key={index}
                        icon={item.icon}
                        title={item.title}
                        description={item.description}
                        index={index}
                    />
                ))}
            </div>
        </SectionWrapper>
    );
};

export default TrustSection;

