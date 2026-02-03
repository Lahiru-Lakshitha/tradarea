"use client"

import { X, MapPin, Clock, Building2, Calendar, CheckCircle2, Send } from 'lucide-react';
import { Job } from '@/lib/jobs';
import { Button } from '@/components/ui/button';

interface JobModalProps {
    job: Job | null;
    isOpen: boolean;
    onClose: () => void;
}

const JobModal = ({ job, isOpen, onClose }: JobModalProps) => {
    if (!job) return null;

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    };

    const handleApply = () => {
        window.location.href = `mailto:careers@tradarealk.com?subject=Application for ${job.title}&body=Dear Hiring Team,%0D%0A%0D%0AI am writing to express my interest in the ${job.title} position at Tradarea.%0D%0A%0D%0A[Please attach your CV and cover letter]%0D%0A%0D%0AThank you for considering my application.%0D%0A%0D%0ABest regards`;
    };

    return (
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                }`}
        >
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div
                className={`relative bg-background rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden transform transition-all duration-300 ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'
                    }`}
            >
                {/* Header */}
                <div className="bg-navy text-primary-foreground p-6 lg:p-8">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <div className="pr-12">
                        <span className={`inline-block px-3 py-1 text-xs font-medium rounded-full mb-4 ${job.type === 'Full-time'
                                ? 'bg-green-500/20 text-green-300'
                                : job.type === 'Part-time'
                                    ? 'bg-blue-500/20 text-blue-300'
                                    : 'bg-orange-500/20 text-orange-300'
                            }`}>
                            {job.type}
                        </span>
                        <h2 className="text-2xl lg:text-3xl font-bold mb-4">{job.title}</h2>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-primary-foreground/80">
                            <div className="flex items-center gap-1.5">
                                <Building2 className="w-4 h-4" />
                                <span>{job.department}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <MapPin className="w-4 h-4" />
                                <span>{job.location}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <Calendar className="w-4 h-4" />
                                <span>Posted {formatDate(job.postedDate)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 lg:p-8 overflow-y-auto max-h-[calc(90vh-200px)]">
                    {/* Description */}
                    <div className="mb-8">
                        <h3 className="text-lg font-semibold text-navy mb-3">About This Role</h3>
                        <p className="text-muted-foreground leading-relaxed">{job.description}</p>
                    </div>

                    {/* Responsibilities */}
                    <div className="mb-8">
                        <h3 className="text-lg font-semibold text-navy mb-3">Responsibilities</h3>
                        <ul className="space-y-2">
                            {job.responsibilities.map((item, index) => (
                                <li key={index} className="flex items-start gap-3 text-muted-foreground">
                                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Requirements */}
                    <div className="mb-8">
                        <h3 className="text-lg font-semibold text-navy mb-3">Requirements</h3>
                        <ul className="space-y-2">
                            {job.requirements.map((item, index) => (
                                <li key={index} className="flex items-start gap-3 text-muted-foreground">
                                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Benefits */}
                    <div className="mb-8">
                        <h3 className="text-lg font-semibold text-navy mb-3">Benefits</h3>
                        <ul className="space-y-2">
                            {job.benefits.map((item, index) => (
                                <li key={index} className="flex items-start gap-3 text-muted-foreground">
                                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Apply Section */}
                    <div className="bg-muted/50 rounded-xl p-6 border border-border">
                        <h3 className="text-lg font-semibold text-navy mb-2">How to Apply</h3>
                        <p className="text-muted-foreground text-sm mb-4">
                            Interested candidates are invited to submit their CV and cover letter to our HR department.
                            Please include the position title in your email subject line.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button
                                onClick={handleApply}
                                className="bg-accent hover:bg-accent/90 text-white"
                            >
                                <Send className="w-4 h-4 mr-2" />
                                Apply via Email
                            </Button>
                            <div className="text-sm text-muted-foreground flex items-center">
                                <span>or send CV to: </span>
                                <a
                                    href="mailto:careers@tradarealk.com"
                                    className="text-accent font-medium ml-1 hover:underline"
                                >
                                    careers@tradarealk.com
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobModal;
