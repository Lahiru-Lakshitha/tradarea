
import dynamic from 'next/dynamic';
import HeroCarousel from '@/components/sections/HeroCarousel';
import TrustBar from '@/components/sections/TrustBar';

const ProductCategories = dynamic(() => import('@/components/sections/ProductCategories'));

const TrustSection = dynamic(() => import('@/components/sections/TrustSection'));
const AboutPreview = dynamic(() => import('@/components/sections/AboutPreview'));
const WhyChooseUs = dynamic(() => import('@/components/sections/WhyChooseUs'));
const ContactCTA = dynamic(() => import('@/components/sections/ContactCTA'));

export default function Home() {
    return (
        <div className="min-h-screen bg-background">

            <main>
                <HeroCarousel />
                <TrustBar />
                <ProductCategories />
                <TrustSection />
                <AboutPreview />
                <WhyChooseUs />
                <ContactCTA />
            </main>

        </div>
    );
}
