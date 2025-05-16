import Conclusion from '@/components/sections/ueber/Conclusion';
import History from '@/components/sections/ueber/History';
import Intro from '@/components/sections/ueber/Intro';
import Leonit from '@/components/sections/ueber/Leonit';
import Sponsoring from '@/components/sections/ueber/Sponsoring';
import Tasim from '@/components/sections/ueber/Tasim';
import FinalApproach from '@/components/ui/FinalApproach';

export default function Page() {
    return (
        <div>
            <Intro />
            <Tasim />
            <Leonit />
            <Conclusion />
            <Sponsoring />
        </div>
    );
}
