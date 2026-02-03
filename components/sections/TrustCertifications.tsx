"use client"

import { Shield, Award, BadgeCheck, Globe, FileCheck, Lock } from 'lucide-react';
import SectionWrapper from '@/components/shared/SectionWrapper';
import SectionHeader from '@/components/shared/SectionHeader';

const certifications = [
    {
        icon: Shield,
        title: 'ISO 17712:2013',
        description: 'Certified high-security freight container seals',
    },
    {
        icon: Award,
        title: 'ISO 9001:2015',
        description: 'Quality management system certified',
    },
    {
        icon: BadgeCheck,
        title: 'C-TPAT Compliant',
        description: 'Customs-Trade Partnership compliance',
    },
    {
        icon: Globe,
        title: 'WCO Certified',
        description: 'World Customs Organization standards',
    },
    {
        icon: FileCheck,
        title: 'AEO Approved',
        description: 'Authorized Economic Operator status',
    },
    {
        icon: Lock,
        title: 'Tamper-Evident',
        description: 'ASTM F1157 testing standards met',
    },
];

const TrustCertifications = () => {
    return (
        <SectionWrapper className="bg-primary dark:bg-card relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOGM5Ljk0MSAwIDE4LTguMDU5IDE4LTE4cy04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNHMxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjAzIi8+PC9nPjwvc3ZnPg==')] opacity-50" />

            <div className="relative z-10">
                <SectionHeader
                    title="Trusted by Leading Enterprises"
                    subtitle="Our products meet the highest international standards and certifications"
                    badge="Trust & Certifications"
                    light={true}
                />

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {certifications.map((cert, index) => (
                        <div
                            key={index}
                            className="bg-white/10 backdrop-blur-sm border border-white/10 p-6 text-center hover:bg-white/15 transition-all duration-300 rounded-xl"
                        >
                            <div className="w-14 h-14 bg-accent/20 flex items-center justify-center mx-auto mb-4 rounded-xl">
                                <cert.icon className="w-7 h-7 text-accent" />
                            </div>
                            <h3 className="text-sm font-bold text-primary-foreground mb-2">
                                {cert.title}
                            </h3>
                            <p className="text-xs text-primary-foreground/60 leading-relaxed">
                                {cert.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Trust Logos Placeholder */}
                <div className="mt-16 pt-16 border-t border-white/10">
                    <p className="text-center text-primary-foreground/50 text-sm mb-8">
                        Trusted by industry-leading companies
                    </p>
                    <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-60">
                        {['Maersk', 'DHL', 'Cargills', 'MAS', 'Hayleys', 'JKH'].map((name, i) => (
                            <div
                                key={i}
                                className="text-primary-foreground/40 font-bold text-lg md:text-xl tracking-wider"
                            >
                                {name}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default TrustCertifications;
