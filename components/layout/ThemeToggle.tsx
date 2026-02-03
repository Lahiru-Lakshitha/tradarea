"use client"

import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

const ThemeToggle = ({ className = '' }: { className?: string }) => {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return <Button variant="ghost" size="icon" className={className} />;
    }

    return (
        <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className={`relative overflow-hidden border-0 ring-0 focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 ${className}`}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
            <Sun className={`h-5 w-5 transition-all duration-300 absolute ${theme === 'dark' ? 'rotate-90 scale-0' : 'rotate-0 scale-100'
                }`} />
            <Moon className={`h-5 w-5 transition-all duration-300 ${theme === 'dark' ? 'rotate-0 scale-100' : '-rotate-90 scale-0'
                }`} />
        </Button>
    );
};

export default ThemeToggle;
