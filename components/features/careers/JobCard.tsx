import { MapPin, Clock, Building2, Calendar } from 'lucide-react';
import { Job } from '@/lib/jobs';
import { Button } from '@/components/ui/button';

interface JobCardProps {
    job: Job;
    onClick: (job: Job) => void;
}

const JobCard = ({ job, onClick }: JobCardProps) => {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    return (
        <div
            className="group relative bg-blue-50/50 dark:bg-card border border-blue-100 dark:border-border/50 rounded-2xl p-6 md:p-8 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:border-accent/40 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            onClick={() => onClick(job)}
        >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="flex-1 space-y-4">
                    {/* Title & Department */}
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span className={`px-3 py-1 text-xs font-semibold rounded-full bg-white dark:bg-accent/10 border border-blue-100 dark:border-transparent text-accent`}>
                                {job.type}
                            </span>
                            <span className="text-sm text-muted-foreground flex items-center gap-1.5">
                                <Building2 className="w-3.5 h-3.5" />
                                {job.department}
                            </span>
                        </div>
                        <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-accent transition-colors">
                            {job.title}
                        </h3>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed max-w-2xl">
                        {job.description}
                    </p>

                    {/* Meta Info */}
                    <div className="flex flex-wrap items-center gap-4 text-sm pt-2">
                        <div className="flex items-center gap-1.5 text-muted-foreground bg-white dark:bg-muted/30 px-3 py-1.5 rounded-full border border-blue-100/50 dark:border-transparent">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>{job.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-muted-foreground bg-white dark:bg-muted/30 px-3 py-1.5 rounded-full border border-blue-100/50 dark:border-transparent">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>Posted {formatDate(job.postedDate)}</span>
                        </div>
                    </div>
                </div>

                {/* Action */}
                <div className="lg:ml-6 mt-2 lg:mt-0">
                    <Button
                        className="bg-accent text-white hover:bg-accent/90 shadow-md hover:shadow-lg transition-all duration-300 rounded-full px-6"
                    >
                        View Details
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default JobCard;
