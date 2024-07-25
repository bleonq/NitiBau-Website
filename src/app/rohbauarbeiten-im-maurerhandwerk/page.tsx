import Expertise from '@/components/sections/rohbauarbeiten/Expertise';
import Intro from '@/components/sections/rohbauarbeiten/Intro';
import MansoryWork from '@/components/sections/rohbauarbeiten/MansoryWork';
import Precise from '@/components/sections/rohbauarbeiten/Precise';
import Renovation from '@/components/sections/rohbauarbeiten/Renovation';
import FinalApproach from '@/components/ui/FinalApproach';

export default function Page() {
    return (
        <div>
            <Intro />
            <Expertise />
            <Precise />
            <MansoryWork />
            <Renovation />
            <FinalApproach text="Auf der Suche nach herausragenden Rohbaurbeiten? Erfahren Sie mehr über unsere Expertise und Leistungen im Bereich Beton, Putz und Mauerwerk." />
        </div>
    );
}
