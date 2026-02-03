import { cn } from "@/lib/utils";

interface SectionWrapperProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
    background?: 'default' | 'muted' | 'card' | 'none';
}

const SectionWrapper = ({
    children,
    className,
    id,
    background = 'default'
}: SectionWrapperProps) => {
    const bgClasses = {
        default: 'bg-background',
        muted: 'bg-muted',
        card: 'bg-card',
        none: ''
    };

    return (
        <section
            id={id}
            className={cn(
                "py-16 md:py-24 lg:py-32",
                bgClasses[background],
                className
            )}
        >
            <div className="container-enterprise">
                {children}
            </div>
        </section>
    );
};

export default SectionWrapper;
