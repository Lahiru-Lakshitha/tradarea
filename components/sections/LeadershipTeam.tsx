"use client"

import { Linkedin, Mail } from 'lucide-react';
import SectionWrapper from '@/components/shared/SectionWrapper';
import SectionHeader from '@/components/shared/SectionHeader';
import MotionWrapper from '@/components/shared/MotionWrapper';

interface TeamMember {
    name: string;
    role: string;
    bio: string;
    image?: string;
}

const leaders: TeamMember[] = [
    {
        name: 'Mahesh Rathnayake',
        role: 'Founder & Managing Director',
        bio: 'With over 20 years of experience in B2B supply chain solutions, Mahesh founded Tradarea with a vision to become Sri Lanka\'s most trusted enterprise supplier.',
    },
    {
        name: 'Dilini Perera',
        role: 'Director of Operations',
        bio: 'Dilini oversees our logistics and quality assurance operations, ensuring every order meets our strict standards before reaching clients.',
    },
    {
        name: 'Ruwan Fernando',
        role: 'Head of Corporate Sales',
        bio: 'Ruwan leads our enterprise sales team, building lasting partnerships with multinational corporations and government institutions.',
    },
    {
        name: 'Chamari Jayawardena',
        role: 'Customer Success Manager',
        bio: 'Chamari ensures our clients receive exceptional support and helps them maximize value from our product solutions.',
    },
];

const LeadershipTeam = () => {
    return (
        <SectionWrapper background="muted" className="overflow-hidden">
            <SectionHeader
                title="Leadership & Team"
                subtitle="Meet the dedicated professionals behind Tradarea's success"
                badge="Our People"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {leaders.map((leader, index) => (
                    <MotionWrapper
                        key={index}
                        delay={index * 0.1}
                        className="group bg-card border border-border p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-500 rounded-2xl hover:-translate-y-2"
                    >
                        {/* Avatar Placeholder */}
                        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-accent/20 to-accent/5 rounded-full flex items-center justify-center border-4 border-accent/20 group-hover:border-accent/40 transition-colors duration-300">
                            <span className="text-3xl font-bold text-accent">
                                {leader.name.split(' ').map(n => n[0]).join('')}
                            </span>
                        </div>

                        <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-accent transition-colors duration-300">
                            {leader.name}
                        </h3>
                        <p className="text-accent font-medium text-sm mb-4">
                            {leader.role}
                        </p>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                            {leader.bio}
                        </p>

                        {/* Social Links */}
                        <div className="flex justify-center gap-3">
                            <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-300">
                                <Linkedin className="w-4 h-4" />
                            </button>
                            <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-all duration-300">
                                <Mail className="w-4 h-4" />
                            </button>
                        </div>
                    </MotionWrapper>
                ))}
            </div>
        </SectionWrapper>
    );
};

export default LeadershipTeam;

