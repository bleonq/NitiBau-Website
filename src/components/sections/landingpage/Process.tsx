import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Skewed from '@/components/ui/divider/Skewed';
import { PROCESS_DATA } from '@/data/process';
import Image from 'next/image';

function Process() {
    return (
        <Section>
            <Skewed variant={'bottomUp'} className="bg-gray-100" />
            <Container className="flex flex-col items-start justify-center gap-lg">
                <Heading>Ablauf der Zusammenarbeit</Heading>
                <div className="grid grid-cols-1 xl:grid-cols-2 items-start justify-center gap-lg w-full">
                    <div className="relative w-full h-full rounded-md overflow-hidden drop-shadow-lg">
                        <Image
                            fill
                            src={'/images/tasim-and-leonidt.png'}
                            alt="example"
                            className="object-cover"
                        />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-lg">
                        {PROCESS_DATA.map((i, key) => (
                            <Card
                                key={key}
                                className="bg-white border border-primary drop-shadow-lg"
                            >
                                <div className="inline-flex items-center justify-center gap-sm">
                                    <Heading className="text-primary">
                                        0{key + 1}.
                                    </Heading>
                                </div>
                                <Heading size={'sm'}>{i.title}</Heading>
                                <Paragraph>{i.description}</Paragraph>
                            </Card>
                        ))}
                    </div>
                </div>
            </Container>
        </Section>
    );
}

export default Process;
