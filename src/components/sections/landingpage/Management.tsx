import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import { MANAGEMENT_DATA } from '@/data/management';
import Image from 'next/image';

function Management() {
    return (
        <Section>
            <div className="bg-gradient-to-b from-gray-100 to-gray-300 w-full h-full absolute -z-20" />
            <Container>
                <div className="flex flex-col items-center justify-center gap-[60px]">
                    <Heading>Die Unternehmensleitung</Heading>
                    <div className="flex flex-col md:flex-row items-center justify-evenly gap-lg w-full">
                        {MANAGEMENT_DATA.map((i, key) => (
                            <div key={key} className="relative">
                                <div className="w-full h-1/2 bg-gray-200 absolute bottom-0 -z-10 rounded-md" />
                                <Image
                                    width={300}
                                    height={455}
                                    src={i.imgSrc}
                                    alt={i.imgAlt}
                                    className="z-10"
                                />
                                <Card className="items-center bg-gray-200 shadow-lg rounded-b-md">
                                    <Heading size={'sm'}>{i.name}</Heading>
                                    <Paragraph>{i.position}</Paragraph>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
            </Container>
        </Section>
    );
}

export default Management;
