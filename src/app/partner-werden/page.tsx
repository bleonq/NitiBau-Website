import Client from '@/components/sections/partner/Client';
import Employee from '@/components/sections/partner/Employee';
import Intro from '@/components/sections/partner/Intro';
import FinalApproach from '@/components/ui/FinalApproach';

export default function Page() {
    return (
        <div>
            <Intro />
            <Client />
            <Employee />
            <FinalApproach text="Interessiert? Füllen Sie das Bewerbungsformular aus, und wir prüfen gemeinsam, wie eine erfolgreiche Zusammenarbeit aussehen kann." />
        </div>
    );
}
