import Faq from '@/components/sections/landingpage/Faq';
import Hero from '@/components/sections/landingpage/Hero';
import Management from '@/components/sections/landingpage/Management';
import Process from '@/components/sections/landingpage/Process';
import References from '@/components/sections/landingpage/References';
import Services from '@/components/sections/landingpage/Services';
import Testimonials from '@/components/sections/landingpage/Testimonials';
import Values from '@/components/sections/landingpage/Values';

export default function Page() {
    return (
        <main>
            <Hero />
            <Services />
            <References />
            <Testimonials />
            <Process />
            <Management />
            <Values />
            <Faq />
            {/* Contact Form */}
        </main>
    );
}
