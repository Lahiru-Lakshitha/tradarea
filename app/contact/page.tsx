"use client"

import { useState } from 'react';
import Image from 'next/image';
import { Phone, Mail, MapPin, Clock, Send, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';


const Contact = () => {
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        toast({
            title: "Message Sent Successfully",
            description: "Our team will respond within 24 business hours.",
        });

        setFormData({
            name: '',
            company: '',
            email: '',
            phone: '',
            subject: '',
            message: '',
        });
        setIsSubmitting(false);
    };

    return (
        <div className="min-h-screen bg-background">


            <main>
                {/* Hero Section */}
                <section className="relative bg-[hsl(222,47%,11%)] pt-24 pb-16 lg:pt-32 lg:pb-20">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOGM5Ljk0MSAwIDE4LTguMDU5IDE4LTE4cy04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNHMxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjAyIi8+PC9nPjwvc3ZnPg==')] opacity-50" />
                    <div className="container-enterprise relative">
                        <div className="max-w-3xl">
                            <p className="text-accent font-medium tracking-widest uppercase text-sm mb-4">Contact Us</p>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.1]">
                                Let's Start a<br />Conversation
                            </h1>
                            <p className="text-xl text-white/80 leading-relaxed max-w-2xl">
                                Whether you need a quote, have questions about our products, or want to discuss
                                a partnership, our team is ready to help.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section className="py-24 lg:py-32">
                    <div className="container-enterprise">
                        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-24">
                            {/* Contact Info */}
                            <div className="lg:col-span-2">
                                <h2 className="text-2xl font-semibold text-foreground mb-8">
                                    Get in Touch
                                </h2>

                                <div className="space-y-8 mb-12">
                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 bg-muted flex items-center justify-center flex-shrink-0 rounded-xl">
                                            <Building2 className="w-6 h-6 text-accent" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground mb-1">Head Office</h3>
                                            <p className="text-muted-foreground">
                                                Tradarea (Pvt) Ltd<br />
                                                Dudley Senanayake Mawatha<br />
                                                Castle Street, Colombo 08<br />
                                                Sri Lanka
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 bg-muted flex items-center justify-center flex-shrink-0 rounded-xl">
                                            <Phone className="w-6 h-6 text-accent" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                                            <p className="text-muted-foreground">
                                                <a href="tel:+94117850750" className="hover:text-accent transition-colors">
                                                    +94 11 785 0750
                                                </a>
                                                <br />
                                                <a href="tel:+94114327427" className="hover:text-accent transition-colors">
                                                    +94 11 432 7427
                                                </a>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 bg-muted flex items-center justify-center flex-shrink-0 rounded-xl">
                                            <Mail className="w-6 h-6 text-accent" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground mb-1">Email</h3>
                                            <p className="text-muted-foreground">
                                                <a href="mailto:info@tradarealk.com" className="hover:text-accent transition-colors">
                                                    info@tradarealk.com
                                                </a>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <div className="w-12 h-12 bg-muted flex items-center justify-center flex-shrink-0 rounded-xl">
                                            <Clock className="w-6 h-6 text-accent" />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-foreground mb-1">Business Hours</h3>
                                            <p className="text-muted-foreground">
                                                Monday – Friday: 8:30 AM – 5:30 PM<br />
                                                Saturday: 8:30 AM – 1:00 PM<br />
                                                Sunday & Holidays: Closed
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Quick Response Promise */}
                                <div className="bg-muted p-8 rounded-xl">
                                    <h3 className="font-semibold text-foreground mb-3">Quick Response Promise</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed">
                                        We respond to all inquiries within 24 business hours. For urgent requirements,
                                        please call our direct line for immediate assistance.
                                    </p>
                                </div>
                            </div>

                            {/* Contact Form */}
                            <div className="lg:col-span-3">
                                <div className="bg-card border border-border p-8 lg:p-12 rounded-2xl">
                                    <h2 className="text-2xl font-semibold text-foreground mb-2">
                                        Send Us a Message
                                    </h2>
                                    <p className="text-muted-foreground mb-8">
                                        Fill out the form below and we'll get back to you shortly.
                                    </p>

                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <Label htmlFor="name">Full Name *</Label>
                                                <Input
                                                    id="name"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    placeholder="John Smith"
                                                    required
                                                    className="h-12 bg-background rounded-xl"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="company">Company Name *</Label>
                                                <Input
                                                    id="company"
                                                    name="company"
                                                    value={formData.company}
                                                    onChange={handleChange}
                                                    placeholder="Company Ltd"
                                                    required
                                                    className="h-12 bg-background rounded-xl"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <Label htmlFor="email">Email Address *</Label>
                                                <Input
                                                    id="email"
                                                    name="email"
                                                    type="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    placeholder="john@company.com"
                                                    required
                                                    className="h-12 bg-background rounded-xl"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="phone">Phone Number</Label>
                                                <Input
                                                    id="phone"
                                                    name="phone"
                                                    type="tel"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    placeholder="+94 11 XXX XXXX"
                                                    className="h-12 bg-background rounded-xl"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="subject">Subject *</Label>
                                            <Input
                                                id="subject"
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleChange}
                                                placeholder="e.g., Quote Request for Bolt Seals"
                                                required
                                                className="h-12 bg-background rounded-xl"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label htmlFor="message">Message *</Label>
                                            <Textarea
                                                id="message"
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                placeholder="Please describe your requirements, quantities needed, and any specific questions..."
                                                required
                                                rows={6}
                                                className="bg-background resize-none rounded-xl"
                                            />
                                        </div>

                                        <Button
                                            type="submit"
                                            variant="default"
                                            size="lg"
                                            disabled={isSubmitting}
                                            className="w-full md:w-auto shadow-glow hover:shadow-glow-lg bg-accent hover:bg-accent/90 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-gray-100"
                                        >
                                            {isSubmitting ? (
                                                <>Sending...</>
                                            ) : (
                                                <>
                                                    Send Message
                                                    <Send className="w-4 h-4 ml-2" />
                                                </>
                                            )}
                                        </Button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Map Section */}
                <section className="py-12 bg-muted/30">
                    <div className="container-enterprise">
                        <div className="relative overflow-hidden rounded-2xl shadow-lg border border-border/10 h-[450px]">
                            <iframe
                                width="100%"
                                height="100%"
                                id="gmap_canvas"
                                src="https://maps.google.com/maps?q=Tradarea+(Pvt)+Ltd,+Castle+Street,+Colombo&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                frameBorder="0"
                                scrolling="no"
                                marginHeight={0}
                                marginWidth={0}
                                title="Tradarea Location Map"
                                className="w-full h-full"
                                allowFullScreen
                                loading="lazy"
                            />
                        </div>
                    </div>
                </section>
            </main>


        </div>
    );
};

export default Contact;
