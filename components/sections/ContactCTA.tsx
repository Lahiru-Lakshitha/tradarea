import Link from 'next/link';
import { ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SectionWrapper from '@/components/shared/SectionWrapper';
import SectionHeader from '@/components/shared/SectionHeader';

const ContactCTA = () => {
    return (
        <SectionWrapper>
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
                {/* Left Content */}
                <div className="space-y-8">
                    <SectionHeader
                        title="Ready to Partner with Us?"
                        subtitle="Contact our sales team to discuss your security seal requirements or office supply needs. We're here to help you find the right solutions."
                        badge="Get In Touch"
                        centered={false}
                        className="mb-0"
                    />

                    <div className="space-y-6">
                        <a
                            href="tel:+94117850750"
                            className="flex items-center gap-4 group"
                        >
                            <div className="w-12 h-12 bg-muted flex items-center justify-center rounded-xl group-hover:bg-accent/10 transition-colors">
                                <Phone className="w-5 h-5 text-foreground group-hover:text-accent transition-colors" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Call Us</p>
                                <p className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                                    +94 11 785 0750
                                </p>
                            </div>
                        </a>

                        <a
                            href="mailto:info@tradarealk.com"
                            className="flex items-center gap-4 group"
                        >
                            <div className="w-12 h-12 bg-muted flex items-center justify-center rounded-xl group-hover:bg-accent/10 transition-colors">
                                <Mail className="w-5 h-5 text-foreground group-hover:text-accent transition-colors" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Email Us</p>
                                <p className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                                    info@tradarealk.com
                                </p>
                            </div>
                        </a>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-muted flex items-center justify-center rounded-xl">
                                <MapPin className="w-5 h-5 text-foreground" />
                            </div>
                            <div>
                                <p className="text-sm text-muted-foreground">Visit Us</p>
                                <p className="text-lg font-semibold text-foreground">
                                    Dudley Senanayake Mawatha, Castle Street,<br />
                                    Colombo 08, Sri Lanka
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right - CTA Box */}
                <div className="bg-card border border-border p-10 lg:p-14 space-y-8 rounded-2xl">
                    <div className="space-y-4">
                        <h3 className="text-2xl lg:text-3xl font-bold text-foreground">
                            Request a Quote
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                            Tell us about your requirements and our team will prepare a customized quote for your business.
                        </p>
                    </div>

                    <ul className="space-y-3">
                        {[
                            'Competitive B2B Pricing',
                            'Bulk Order Discounts',
                            'Custom Branding Options',
                            'Fast Turnaround Time',
                        ].map((item, index) => (
                            <li key={index} className="flex items-center gap-3 text-muted-foreground">
                                <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                                {item}
                            </li>
                        ))}
                    </ul>

                    <Button
                        asChild
                        variant="default"
                        size="lg"
                        className="w-full shadow-glow hover:shadow-glow-lg"
                    >
                        <Link href="/contact">
                            Contact Our Team
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </Link>
                    </Button>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default ContactCTA;
