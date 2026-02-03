import Link from 'next/link';
import { ShieldCheck, Truck, BadgeDollarSign, HeadphonesIcon, Users, Award, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';


const differentiators = [
    {
        icon: ShieldCheck,
        title: 'Certified Quality Products',
        description: 'All our security seals meet international standards including ISO 17712:2013. Every product undergoes rigorous quality testing before delivery.',
        highlights: ['ISO 17712 Certified', 'C-TPAT Compliant', 'Quality Guaranteed'],
    },
    {
        icon: Truck,
        title: 'Reliable Supply Chain',
        description: 'Our robust logistics network ensures consistent product availability and on-time delivery across Sri Lanka and international markets.',
        highlights: ['99.8% On-Time Delivery', 'National Coverage', 'Express Options'],
    },
    {
        icon: BadgeDollarSign,
        title: 'Corporate Pricing',
        description: 'Competitive B2B pricing with volume discounts, flexible payment terms, and customized pricing structures for long-term partners.',
        highlights: ['Volume Discounts', 'Flexible Terms', 'Cost Optimization'],
    },
    {
        icon: HeadphonesIcon,
        title: 'Professional Service',
        description: 'Dedicated account managers provide personalized support, from product selection to after-sales service and technical consultation.',
        highlights: ['Dedicated Managers', 'Technical Support', 'Quick Response'],
    },
    {
        icon: Users,
        title: 'Long-Term Partnerships',
        description: 'We invest in relationships, not transactions. Our average client partnership spans over 7 years, reflecting our commitment to mutual success.',
        highlights: ['7+ Year Avg Partnership', 'Trusted Relationships', 'Growth Support'],
    },
    {
        icon: Award,
        title: 'Industry Recognition',
        description: 'Recognized as a leading B2B supplier in Sri Lanka, trusted by multinational corporations, government agencies, and SMEs alike.',
        highlights: ['500+ Corporate Clients', '15+ Years Experience', 'Industry Leader'],
    },
];

const guarantees = [
    'ISO-certified products with full documentation',
    'Transparent pricing with no hidden charges',
    'Flexible order quantities from samples to bulk',
    'Custom branding and serialization available',
    'Same-day dispatch for in-stock items',
    'Dedicated account manager for every client',
    'Technical consultation at no extra cost',
    'Easy returns and replacement policy',
];

const WhyUs = () => {
    return (
        <div className="min-h-screen bg-background">


            <main>
                {/* Hero Section */}
                <section className="relative bg-[hsl(222,47%,11%)] pt-24 pb-16 lg:pt-32 lg:pb-20">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOGM5Ljk0MSAwIDE4LTguMDU5IDE4LTE4cy04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNHMxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjAyIi8+PC9nPjwvc3ZnPg==')] opacity-50" />
                    <div className="container-enterprise relative">
                        <div className="max-w-3xl">
                            <p className="text-accent font-medium tracking-widest uppercase text-sm mb-4">Why Choose Tradarea</p>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.1]">
                                The Partner Your<br />Business Deserves
                            </h1>
                            <p className="text-xl text-white/80 leading-relaxed max-w-2xl">
                                Discover why over 500 enterprises trust Tradarea as their preferred supplier
                                for security solutions and office supplies.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Differentiators */}
                <section className="py-24 lg:py-32">
                    <div className="container-enterprise">
                        <div className="text-center mb-16">
                            <p className="text-accent font-medium tracking-widest uppercase text-sm mb-4">Our Advantages</p>
                            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                                What Sets Us Apart
                            </h2>
                            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                We combine quality products with exceptional service to deliver unmatched value
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {differentiators.map((item, index) => (
                                <div
                                    key={index}
                                    className="group bg-card border border-border p-8 lg:p-10 hover:border-accent/30 hover:shadow-xl transition-all duration-500 rounded-2xl"
                                >
                                    <div className="w-14 h-14 bg-accent/10 flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors duration-300 rounded-xl">
                                        <item.icon className="w-7 h-7 text-accent transition-colors duration-300" />
                                    </div>
                                    <h3 className="text-xl font-semibold text-foreground mb-4 group-hover:text-accent transition-colors duration-300">
                                        {item.title}
                                    </h3>
                                    <p className="text-muted-foreground leading-relaxed mb-6">
                                        {item.description}
                                    </p>
                                    <ul className="space-y-2">
                                        {item.highlights.map((highlight, idx) => (
                                            <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                                                <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Our Promise */}
                <section className="py-24 lg:py-32 bg-muted">
                    <div className="container-enterprise">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                            <div>
                                <p className="text-accent font-medium tracking-widest uppercase text-sm mb-4">Our Promise</p>
                                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
                                    The Tradarea Guarantee
                                </h2>
                                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                                    When you partner with Tradarea, you're not just getting products—you're gaining
                                    a dedicated team committed to your success. Here's what you can always expect:
                                </p>
                                <ul className="space-y-4">
                                    {guarantees.map((guarantee, index) => (
                                        <li key={index} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                                            <span className="text-foreground">{guarantee}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="bg-card border border-border p-10 lg:p-12 rounded-2xl">
                                <h3 className="text-2xl font-semibold text-foreground mb-6">
                                    Client Success Metrics
                                </h3>
                                <div className="space-y-8">
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <span className="text-muted-foreground">Client Satisfaction</span>
                                            <span className="text-accent font-semibold">98%</span>
                                        </div>
                                        <div className="h-2 bg-muted rounded-full">
                                            <div className="h-full bg-accent rounded-full" style={{ width: '98%' }} />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <span className="text-muted-foreground">On-Time Delivery</span>
                                            <span className="text-accent font-semibold">99.8%</span>
                                        </div>
                                        <div className="h-2 bg-muted rounded-full">
                                            <div className="h-full bg-accent rounded-full" style={{ width: '99.8%' }} />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <span className="text-muted-foreground">Product Quality Rate</span>
                                            <span className="text-accent font-semibold">99.9%</span>
                                        </div>
                                        <div className="h-2 bg-muted rounded-full">
                                            <div className="h-full bg-accent rounded-full" style={{ width: '99.9%' }} />
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between mb-2">
                                            <span className="text-muted-foreground">Client Retention</span>
                                            <span className="text-accent font-semibold">95%</span>
                                        </div>
                                        <div className="h-2 bg-muted rounded-full">
                                            <div className="h-full bg-accent rounded-full" style={{ width: '95%' }} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-24 bg-card border-t border-border">
                    <div className="container-enterprise text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                            Experience the Tradarea Difference
                        </h2>
                        <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
                            Join hundreds of successful enterprises. Let's discuss how we can support your business goals.
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            <Button
                                asChild
                                variant="default" // accent
                                size="lg"
                                className="shadow-glow hover:shadow-glow-lg bg-accent hover:bg-accent/90 text-white"
                            >
                                <Link href="/contact">
                                    Start a Conversation
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </Button>
                            <Button
                                asChild
                                variant="outline"
                                size="lg"
                            >
                                <Link href="/products">Explore Products</Link>
                            </Button>
                        </div>
                    </div>
                </section>
            </main>


        </div>
    );
};

export default WhyUs;
