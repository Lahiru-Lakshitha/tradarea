"use client"

import { useState, useMemo } from 'react';
import { Search, Users, Target, Heart, Briefcase, Clock } from 'lucide-react';

import JobCard from '@/components/features/careers/JobCard';
import dynamic from 'next/dynamic';

const JobModal = dynamic(() => import('@/components/features/careers/JobModal'), {
    loading: () => null,
});
import { departments, employmentTypes, Job } from '@/lib/jobs';
import { Input } from '@/components/ui/input';

const CareersClient = ({ initialJobs }: { initialJobs: Job[] }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDepartment, setSelectedDepartment] = useState('All Departments');
    const [selectedType, setSelectedType] = useState('All Types');
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const filteredJobs = useMemo(() => {
        return initialJobs.filter((job) => {
            // Search filter
            if (searchQuery) {
                const query = searchQuery.toLowerCase();
                const matchesTitle = job.title.toLowerCase().includes(query);
                const matchesDept = job.department.toLowerCase().includes(query);
                const matchesDesc = job.description.toLowerCase().includes(query);
                if (!matchesTitle && !matchesDept && !matchesDesc) return false;
            }

            // Department filter
            if (selectedDepartment !== 'All Departments' && job.department !== selectedDepartment) {
                return false;
            }

            // Type filter
            if (selectedType !== 'All Types' && job.type !== selectedType) {
                return false;
            }

            return true;
        });
    }, [initialJobs, searchQuery, selectedDepartment, selectedType]);

    const handleJobClick = (job: Job) => {
        setSelectedJob(job);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedJob(null), 300);
    };

    const benefits = [
        { icon: Users, title: 'Collaborative Team', description: 'Work with passionate professionals in a supportive environment' },
        { icon: Target, title: 'Growth Opportunities', description: 'Clear career paths and professional development support' },
        { icon: Heart, title: 'Work-Life Balance', description: 'Flexible arrangements and comprehensive health benefits' },
        { icon: Briefcase, title: 'Industry Experience', description: 'Gain expertise in B2B security and office solutions' },
    ];

    return (
        <div className="min-h-screen bg-background">


            <main>
                {/* Hero Section */}
                <section className="relative bg-[hsl(222,47%,11%)] pt-20 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOGM5Ljk0MSAwIDE4LTguMDU5IDE4LTE4cy04LjA1OS0xOC0xOC0xOHptMCAzMmMtNy43MzIgMC0xNC02LjI2OC0xNC0xNHM2LjI2OC0xNCAxNC0xNHMxNCA2LjI2OCAxNCAxNC02LjI2OCAxNC0xNCAxNHoiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iLjAyIi8+PC9nPjwvc3ZnPg==')] opacity-50" />
                    <div className="container-enterprise relative">
                        <div className="max-w-3xl">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-12 h-[2px] bg-accent" />
                                <span className="text-accent text-sm font-medium tracking-widest uppercase">Join Our Team</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.1]">
                                Careers at<br />Tradarea
                            </h1>
                            <p className="text-xl text-white/80 leading-relaxed max-w-2xl">
                                Join a leading B2B supplier in Sri Lanka. Build your career with a company that values
                                innovation, integrity, and excellence.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Job Listings - MOVED UP */}
                <section className="py-20 lg:py-28 bg-background">
                    <div className="container-enterprise">
                        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
                            <div>
                                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                                    Open Positions
                                </h2>
                                <p className="text-muted-foreground text-lg">
                                    Explore current opportunities and find your perfect role.
                                </p>
                            </div>
                            <div className="bg-accent/10 px-4 py-2 rounded-full text-accent font-semibold text-sm">
                                {filteredJobs.length} {filteredJobs.length === 1 ? 'Role' : 'Roles'} Available
                            </div>
                        </div>

                        {/* Filters */}
                        <div className="mb-10">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {/* Search */}
                                <div className="relative group">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
                                    <Input
                                        type="text"
                                        placeholder="Search by role..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="pl-11 h-12 rounded-xl border-border bg-card shadow-sm hover:border-accent/50 focus:border-accent transition-all"
                                    />
                                </div>

                                {/* Department Filter */}
                                <div className="relative group">
                                    <select
                                        value={selectedDepartment}
                                        onChange={(e) => setSelectedDepartment(e.target.value)}
                                        className="h-12 w-full pl-4 pr-10 rounded-xl border border-border bg-card shadow-sm text-foreground text-sm focus:outline-none focus:border-accent hover:border-accent/50 transition-all appearance-none cursor-pointer"
                                    >
                                        {departments.map((dept) => (
                                            <option key={dept} value={dept}>{dept}</option>
                                        ))}
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                        <Briefcase className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                                    </div>
                                </div>

                                {/* Type Filter */}
                                <div className="relative group">
                                    <select
                                        value={selectedType}
                                        onChange={(e) => setSelectedType(e.target.value)}
                                        className="h-12 w-full pl-4 pr-10 rounded-xl border border-border bg-card shadow-sm text-foreground text-sm focus:outline-none focus:border-accent hover:border-accent/50 transition-all appearance-none cursor-pointer"
                                    >
                                        {employmentTypes.map((type) => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                        <Clock className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Job Cards */}
                        {filteredJobs.length > 0 ? (
                            <div className="space-y-6">
                                {filteredJobs.map((job) => (
                                    <JobCard key={job.id} job={job} onClick={handleJobClick} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-24 bg-muted/20 border border-dashed border-border rounded-3xl">
                                <Search className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
                                <h3 className="text-xl font-semibold text-foreground mb-2">No positions found</h3>
                                <p className="text-muted-foreground max-w-md mx-auto">
                                    We couldn't find any positions matching your search. Try broadening your criteria.
                                </p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Why Work With Us - MOVED DOWN & REDESIGNED */}
                <section className="py-20 lg:py-28 bg-[hsl(210,40%,98%)] dark:bg-[hsl(222,47%,10%)]">
                    <div className="container-enterprise">
                        <div className="text-center max-w-2xl mx-auto mb-16">
                            <span className="text-accent font-semibold tracking-wider text-sm uppercase mb-3 block">Company Culture</span>
                            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                                Why Work With Us
                            </h2>
                            <p className="text-muted-foreground text-lg leading-relaxed">
                                Join a team that values growth, innovation, and well-being.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {benefits.map((benefit, index) => (
                                <div
                                    key={index}
                                    className="bg-accent p-8 rounded-2xl border border-accent hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                                >
                                    <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                        <benefit.icon className="w-7 h-7 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
                                    <p className="text-blue-100 text-sm leading-relaxed">{benefit.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 lg:py-28 bg-card border-t border-border">
                    <div className="container-enterprise text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Don't See the Right Fit?
                        </h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-10">
                            We're always looking for talented individuals to join our team. Send us your resume
                            and we'll keep you in mind for future opportunities.
                        </p>
                        <a
                            href="mailto:careers@tradarealk.com?subject=General Application"
                            className="inline-flex items-center gap-2 bg-accent text-white px-8 py-4 rounded-full font-bold hover:bg-accent/90 transition-all shadow-glow hover:shadow-glow-lg hover:-translate-y-1"
                        >
                            Send Your Resume
                        </a>
                    </div>
                </section>
            </main>



            {/* Job Modal */}
            <JobModal
                job={selectedJob}
                isOpen={isModalOpen}
                onClose={handleCloseModal}
            />
        </div>
    );
};

export default CareersClient;
