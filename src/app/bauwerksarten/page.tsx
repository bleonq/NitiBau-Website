import NewBuilding from '@/components/sections/bauwerksarten/NewBuilding';
import Intro from '@/components/sections/bauwerksarten/Intro';
import HallsAndOffices from '@/components/sections/bauwerksarten/HallsAndOffices';
import Additions from '@/components/sections/bauwerksarten/Additions';
import Versatile from '@/components/sections/bauwerksarten/Versatile';
import FinalApproach from '@/components/ui/FinalApproach';

export default function Page() {
    return (
        <div>
            <Intro />
            <NewBuilding />
            <HallsAndOffices />
            <Additions />
            <Versatile />
            <FinalApproach text="Qualität durch präzise Ausführung und fundierte Fachkenntnisse stehen bei uns im Fokus." />
        </div>
    );
}
