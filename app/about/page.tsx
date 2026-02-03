"use client"

import { motion } from 'framer-motion';
import { Target, Eye, Award, Handshake } from 'lucide-react';

import AnimatedCounter from '@/components/shared/AnimatedCounter';
import TestimonialsCarousel from '@/components/sections/TestimonialsCarousel';
import TrustCertifications from '@/components/sections/TrustCertifications';
import LeadershipTeam from '@/components/sections/LeadershipTeam';

const values = [
    {
        icon: Target,
        title: 'Our Mission',
        description: 'To introduce most innovative business solutions to our valued customers whilst creating friendly working environment to our employees by yielding the best return on investment',
    },
    {
        icon: Eye,
        title: 'Our Vision',
        description: 'To be the most innovative, trusted solution provider to corporate in Sri Lanka and Multinational',
    },
    {
        icon: Award,
        title: 'Quality Commitment',
        description: 'Every product we supply meets international standards and certifications. Our ISO 17712 certified security seals are trusted by leading logistics companies worldwide.',
    },
    {
        icon: Handshake,
        title: 'Partnership Approach',
        description: 'We believe in building long-term relationships, not just transactions. Our dedicated account managers work closely with each client to understand and serve their unique needs.',
    },
];

const milestones = [
    { year: '2008', title: 'Company Founded', description: 'Tradarea established in Colombo as a B2B security products supplier.' },
    { year: '2012', title: 'ISO Certification', description: 'Achieved ISO 17712 certification for high-security container seals.' },
    { year: '2015', title: 'Office Supplies Division', description: 'Expanded into corporate office and IT supplies market.' },
    { year: '2018', title: 'Regional Expansion', description: 'Extended services across South Asia with international partnerships.' },
    { year: '2022', title: '500+ Corporate Clients', description: 'Milestone of serving over 500 active corporate accounts.' },
    { year: 'Today', title: 'Industry Leadership', description: 'Recognized as a leading B2B supplier in Sri Lanka.' },
];

const stats = [
    { value: 18, suffix: '+', label: 'Years of Excellence' },
    { value: 500, suffix: '+', label: 'Corporate Clients' },
    { value: 5, suffix: '+', label: 'Countries Served' },
    { value: 100, suffix: 'K+', label: 'Products Delivered' },
];

const About = () => {
    return (
        <div className="min-h-screen bg-background">


            <main>
                {/* Hero Section - Matching other pages */}
                <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 bg-[hsl(222,47%,11%)] overflow-hidden">
                    {/* Subtle Background Pattern */}
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute inset-0" style={{
                            backgroundImage: `radial-gradient(circle at 25% 25%, hsl(var(--accent) / 0.15) 0%, transparent 50%),
                               radial-gradient(circle at 75% 75%, hsl(var(--accent) / 0.1) 0%, transparent 50%)`,
                        }} />
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOGM5Ljk0MSAwIDE4LTguMDU5IDE4LTE4cy04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNHMxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjAzIi8+PC9nPjwvc3ZnPg==')]" />
                    </div>

                    <div className="container-enterprise relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="max-w-3xl"
                        >
                            <p className="text-accent font-medium tracking-widest uppercase text-sm mb-4">
                                About Tradarea
                            </p>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.1]">
                                Building Trust Through Quality, Reliability & Partnership
                            </h1>
                            <p className="text-lg lg:text-xl text-white/80 leading-relaxed max-w-2xl">
                                For over 15 years, Tradarea has been Sri Lanka's trusted partner for enterprise
                                security solutions and office supplies, serving corporate clients across multiple industries.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Company Story - Premium Two-Column */}
                <section className="py-16 lg:py-20 bg-background">
                    <div className="container-enterprise">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-[2px] bg-accent" />
                                    <span className="text-accent text-sm font-medium tracking-widest uppercase">Our Story</span>
                                </div>
                                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-8 leading-tight">
                                    A Legacy of Excellence in B2B Supply Solutions
                                </h2>
                                <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                                    <p>
                                        Tradarea (Pvt) Ltd was incorporated in the year 2008
                                        as a Private Limited Liability company with its humble
                                        beginning. Today, Tradarea (Pvt) Ltd is a large Company
                                        with over 2500 satisfied corporate clients with
                                        unmatched presence throughout Sri Lanka. At the
                                        beginning, we imported and supplied security seals to
                                        cater to logistics & safety in Sri Lanka.
                                    </p>
                                    <p>
                                        As a business expansion, we have extended to serve
                                        cooperate offices, factories & hotels by providing
                                        Automatic air fresheners with highly effective
                                        environmental friendly Air Freshener solutions. As the
                                        company grew, another expansion wing was Generic
                                        Laser Toners in our own two brands namely Gaffa and
                                        Ayyu to cater to all brands of printer models with best
                                        aftercare services and the best quality products in it’s
                                        industry. Recently, we also introduced wristbands to the
                                        market.
                                    </p>
                                    <p>
                                        The other wing at expansion was Thermal and
                                        NCR paper rolls as well as brand new computer parts
                                        with extended warranty and pre ink rubber stamps which
                                        plays a crucial role in the corporate sector for sealing
                                        documents.
                                    </p>
                                </div>
                            </motion.div>

                            {/* Animated Stats Grid */}
                            <motion.div
                                initial={{ opacity: 0, x: 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="grid grid-cols-2 gap-6"
                            >
                                {stats.map((stat, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        whileHover={{ y: -5, scale: 1.02 }}
                                        className={`p-8 lg:p-10 text-center shadow-xl transition-all duration-300 rounded-2xl ${index % 2 === 0
                                            ? 'bg-accent text-accent-foreground'
                                            : 'bg-card border border-border text-foreground'
                                            }`}
                                    >
                                        <AnimatedCounter
                                            end={stat.value}
                                            suffix={stat.suffix}
                                            className={`text-4xl lg:text-5xl font-bold block mb-2 ${index % 2 === 0 ? 'text-accent-foreground' : 'text-accent'
                                                }`}
                                        />
                                        <p className={`font-medium ${index % 2 === 0 ? 'text-accent-foreground/80' : 'text-muted-foreground'
                                            }`}>
                                            {stat.label}
                                        </p>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Mission & Vision - Premium Cards */}
                <section className="py-16 lg:py-20 bg-muted">
                    <div className="container-enterprise">
                        <motion.div
                            className="text-center mb-16"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="flex items-center justify-center gap-4 mb-4">
                                <div className="w-12 h-[2px] bg-accent" />
                                <span className="text-accent text-sm font-medium tracking-widest uppercase">Our Foundation</span>
                                <div className="w-12 h-[2px] bg-accent" />
                            </div>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                                Mission, Vision & Values
                            </h2>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                The principles that guide everything we do
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {values.map((value, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    whileHover={{ y: -8, scale: 1.01 }}
                                    className="group bg-card border border-border p-10 lg:p-12 shadow-lg hover:shadow-2xl transition-all duration-500 rounded-2xl"
                                >
                                    <div className="w-16 h-16 bg-accent/10 group-hover:bg-accent/20 flex items-center justify-center mb-6 transition-colors duration-300 rounded-xl">
                                        <value.icon className="w-8 h-8 text-accent" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-accent transition-colors duration-300">
                                        {value.title}
                                    </h3>
                                    <p className="text-muted-foreground leading-relaxed text-lg">
                                        {value.description}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Trust & Certifications */}
                <TrustCertifications />

                {/* Leadership & Team */}
                <LeadershipTeam />

                {/* Timeline - Premium */}
                <section className="py-16 lg:py-20 bg-background">
                    <div className="container-enterprise">
                        <motion.div
                            className="text-center mb-16"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <div className="flex items-center justify-center gap-4 mb-4">
                                <div className="w-12 h-[2px] bg-accent" />
                                <span className="text-accent text-sm font-medium tracking-widest uppercase">Our Journey</span>
                                <div className="w-12 h-[2px] bg-accent" />
                            </div>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                                Company Milestones
                            </h2>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                Key moments that shaped who we are today
                            </p>
                        </motion.div>

                        <div className="max-w-4xl mx-auto">
                            {milestones.map((milestone, index) => (
                                <motion.div
                                    key={index}
                                    className="flex gap-8 mb-12 last:mb-0"
                                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                >
                                    <div className="flex flex-col items-center">
                                        <motion.div
                                            className="w-20 h-20 bg-accent text-accent-foreground font-bold flex items-center justify-center text-base shadow-lg rounded-2xl"
                                            whileHover={{ scale: 1.1 }}
                                            transition={{ type: 'spring', stiffness: 300 }}
                                        >
                                            {milestone.year}
                                        </motion.div>
                                        {index !== milestones.length - 1 && (
                                            <div className="w-0.5 h-full bg-gradient-to-b from-accent to-border mt-4" />
                                        )}
                                    </div>
                                    <div className="pt-4 pb-8">
                                        <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-3">
                                            {milestone.title}
                                        </h3>
                                        <p className="text-lg text-muted-foreground leading-relaxed">
                                            {milestone.description}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Testimonials Carousel */}
                <TestimonialsCarousel />
            </main>


        </div>
    );
};

export default About;
