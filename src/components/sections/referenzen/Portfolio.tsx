import { buttonVariants } from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import { REFERENCES_DATA } from '@/data/references';
import { cn } from '@/lib/utils';
import { Link, ChevronRight } from 'lucide-react';
import Image from 'next/image';

function Portfolio() {
    return (
        <Section>
            <Container>
                <div className='grid lg:grid-cols-2 gap-lg'>
                    {REFERENCES_DATA.map((i, key) => (
                        <Card key={key} className="group relative bg-white shadow-lg">
                            <Heading size={'sm'}>
                                {i.projectName}
                            </Heading>
                            <div className="flex flex-col items-start justify-start w-full gap-lg">
                                <div className="relative w-full sm:min-w-[400px] h-[350px] rounded-md overflow-hidden shadow-lg">
                                    <Image
                                        fill
                                        src={i.imgSrc}
                                        alt={i.imgAlt}
                                        className="object-cover lg:group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                                <div className="flex flex-col items-start justify-start gap-lg">
                                    <div className="flex items-start justify-start gap-lg">
                                        <div className="flex flex-col items-start justify-center gap-md">
                                            <Paragraph size={'sm'} className='font-bold'>
                                                Bauort
                                            </Paragraph>
                                            <Paragraph
                                                size={'sm'}
                                                className="py-[2px] rounded-md bg-white"
                                            >
                                                {i.location}
                                            </Paragraph>
                                        </div>{' '}
                                        <div className="flex flex-col items-start justify-center gap-md">
                                            <Paragraph size={'sm'} className='font-bold'>
                                                Geschäftsbereiche
                                            </Paragraph>
                                            {i.services.map(
                                                (i, key) => (
                                                    <Paragraph
                                                        key={key}
                                                        size={'sm'}
                                                        className="rounded-md bg-white"
                                                    >
                                                        {i.title}
                                                    </Paragraph>
                                                )
                                            )}
                                        </div>
                                    </div>
                                </div>
                                {i.description ? <div className="flex flex-col items-start justify-center gap-md bg-zinc-100 p-3 rounded-md">
                                    {i.description}
                                </div> : null}
                            </div>
                        </Card>
                    ))}
                </div>
            </Container>
        </Section>
    );
}

export default Portfolio;
