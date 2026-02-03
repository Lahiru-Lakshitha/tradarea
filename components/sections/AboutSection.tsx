import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import aboutImage from '@/assets/about-image.jpg'; // We'll need to check if this image exists or use a placeholder
import { Button } from '@/components/ui/button';

const AboutSection = () => {
    // Fallback if image import fails is handled by next/image or we can check file existence.
    // Assuming assets are copied or accessible. We might need to copy assets/ to public/images later or rely on TS path alias if Next.js handles it (it usually doesn't handle src/assets import directly for Image unless configured or copied).
    // For now, let's assume I will address assets in a cleanup step. I'll use a placeholder if needed in execution.

    return (
        <section className="section-padding bg-background overflow-hidden">
            <div className="container-enterprise">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Image Column */}
                    <div className="relative order-2 lg:order-1">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            {/* Note: I will need to ensure this image exists in public/images or src/assets is reachable. 
                  For Next.js, static assets are best in public/. I will assume I'll move assets later. 
                  For now, I'll use the imported path but I should probably move it to public. */}
                            <div className="relative aspect-[4/3] w-full h-full bg-muted">
                                <Image
                                    src={aboutImage}
                                    alt="About Tradarea"
                                    className="w-full h-full object-cover"
                                    width={800}
                                    height={600}
                                />
                            </div>

                            {/* Floating Stat Card */}
                            <div className="absolute -bottom-6 -right-6 md:bottom-8 md:-right-8 bg-card p-6 md:p-8 rounded-xl shadow-xl border border-border max-w-[200px] md:max-w-xs animate-bounce-slow hidden md:block">
                                <p className="text-4xl md:text-5xl font-bold text-accent mb-2">15+</p>
                                <p className="text-sm md:text-base font-medium text-foreground">Years of Excellence in Supply Chain Solutions</p>
                            </div>
                        </div>

                        {/* Decorative decorative elements */}
                        <div className="absolute -top-12 -left-12 w-64 h-64 bg-accent/5 rounded-full blur-3xl -z-10" />
                        <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-gold/5 rounded-full blur-3xl -z-10" />
                    </div>

                    {/* Content Column */}
                    <div className="space-y-6 md:space-y-8 order-1 lg:order-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                            </span>
                            About Tradarea
                        </div>

                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                            Securing Your Business, <span className="text-gradient-accent">Empowering Your Growth</span>
                        </h2>

                        <p className="text-lg text-muted-foreground leading-relaxed">
                            Founded with a vision to revolutionize B2B supply in Sri Lanka, Tradarea has grown into a trusted partner for over 500 corporate clients. We specialize in high-security seals and premium office solutions that ensure integrity and efficiency in your operations.
                        </p>

                        <div className="space-y-4">
                            {[
                                'ISO 17712:2013 Certified Security Products',
                                'Comprehensive Office & IT Supply Solutions',
                                'Dedicated Account Management',
                                'Island-wide Delivery Network'
                            ].map((item, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                                    <span className="text-foreground font-medium">{item}</span>
                                </div>
                            ))}
                        </div>

                        <div className="pt-4">
                            <Button
                                asChild
                                variant="default" // mapped to accent color via css class usually or I can add accent variant to button.tsx
                                size="lg"
                                className="shadow-glow hover:shadow-glow-lg bg-accent hover:bg-accent/90 text-white"
                            >
                                <Link href="/about">
                                    Discover Our Story
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
