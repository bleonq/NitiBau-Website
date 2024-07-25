import Image from 'next/image';
import { FC } from 'react';
import Heading from './Heading';
import { Button } from './Button';
import Section from './Section';
import Container from './Container';
import Card from './Card';

interface FinalApproachProps {
    text: string;
}

const FinalApproach: FC<FinalApproachProps> = ({ text }) => {
    return (
        <Section>
            <Container>
                <Card className="bg-primary shadow-2xl flex-col-reverse lg:grid lg:grid-cols-[0.35fr_0.65fr] items-center justify-center">
                    <Image
                        width={300}
                        height={450}
                        src={'/images/tasim.png'}
                        alt="tsaim-memethi"
                        className="translate-y-6"
                    />
                    <div className="flex flex-col items-start justify-center gap-lg">
                        <Heading className="text-white">{text}</Heading>
                        <Button>Erstgespräch vereinbaren</Button>
                    </div>
                </Card>
            </Container>
        </Section>
    );
};

export default FinalApproach;
