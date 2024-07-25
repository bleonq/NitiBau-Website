import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Section from '@/components/ui/Section';
import Image from 'next/image';
import Link from 'next/link';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/Tooltip"


function Sponsoring() {
    return (
        <Section>
            <Container>
                <Card className="lg:flex-row">
                    <div className='flex flex-col items-start'>
                        <Heading>
                            Wir sind stolze <br /> Sponsoren des
                        </Heading>
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger className='flex justify-start'>
                                    <Link
                                        href={'https://www.fc-kastrioti-stukenbrock.de/'}
                                        target={'_blank'}
                                        className="text-blue-400 font-semibold leading-tight tracking-tight text-2xl md:text-3xl lg:text-4xl underline-offset-4 hover:underline text-2xl md:text-3xl lg:text-4xl font-semibold leading-tight tracking-tight text-left"
                                    >
                                        FC Kastrioti Stukenbrock
                                    </Link></TooltipTrigger>
                                <TooltipContent className='p-0 hidden lg:block'>
                                    <Image
                                        width={1900}
                                        height={990}
                                        src={'/images/kastrioti-website.png'}
                                        alt="fc_kastrioti"
                                        className="rounded-md drop-shadow-lg max-w-lg"
                                    />
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    </div>
                    <Image
                        width={800}
                        height={600}
                        src={'/images/niti-bau-sponsor_kastrioti.png'}
                        alt="nitibau-und-fc_kastrioti"
                        className="rounded-md drop-shadow-lg"
                    />
                </Card>
            </Container>
        </Section>
    );
}

export default Sponsoring;
