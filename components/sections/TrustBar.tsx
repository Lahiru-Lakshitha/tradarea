import { Shield, Award, Truck, Users, Globe } from 'lucide-react';

const trustItems = [
    { icon: Shield, text: 'ISO Certified Products' },
    { icon: Award, text: 'Quality Assured' },
    { icon: Truck, text: 'Nationwide Delivery' },
    { icon: Users, text: 'B2B Specialists' },
    { icon: Globe, text: 'International Standards' },
];

const TrustBar = () => {
    return (
        <section className="bg-muted py-6 border-y border-border">
            <div className="container-enterprise">
                <div className="grid grid-cols-2 gap-x-4 gap-y-6 md:flex md:flex-wrap md:justify-center lg:justify-between items-center">
                    {trustItems.map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-col md:flex-row items-center justify-center md:justify-start text-center md:text-left p-4 md:p-0 gap-3 bg-white dark:bg-card md:bg-transparent border border-border/50 md:border-0 rounded-xl md:rounded-none shadow-sm md:shadow-none text-muted-foreground"
                        >
                            <item.icon className="w-5 h-5 text-accent" />
                            <span className="text-sm font-medium tracking-wide">{item.text}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustBar;
