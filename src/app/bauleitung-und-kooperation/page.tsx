import Intro from '@/components/sections/kooperation/Intro';
import Leading from '@/components/sections/kooperation/Leading';
import Quality from '@/components/sections/kooperation/Quality';
import Results from '@/components/sections/kooperation/Results';
import Tasks from '@/components/sections/kooperation/Tasks';
import FinalApproach from '@/components/ui/FinalApproach';

export default function Page() {
    return (
        <div>
            <Intro />
            <Leading />
            <Results />
            <Tasks />
            <Quality />
            <FinalApproach text="In der Bauleitung und in Kooperationen setzen wir auf professionelle und effiziente Herangehensweisen. Qualität und Zusammenarbeit sind für uns zentrale Elemente für den Erfolg von Bauprojekten." />
        </div>
    );
}
