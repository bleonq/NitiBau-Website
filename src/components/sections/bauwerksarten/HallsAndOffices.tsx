import { Button, buttonVariants } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Image from 'next/image';
import Link from 'next/link';

function HallsAndOffices() {
    return (
        <Section>
            <Container>
                <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 items-center justify-center gap-lg">
                    <Image
                        width={1200}
                        height={750}
                        src={'/exmp-2.jpeg'}
                        alt="house"
                        className="rounded-md"
                    />
                    <div className="flex flex-col items-start justify-center gap-lg">
                        <Heading>Gewerbehallen und Bürogebäude</Heading>
                        <Paragraph>
                            Die Konstruktion von Gewerbehallen und Bürogebäuden
                            erfordert ein besonderes Verständnis für gewerbliche
                            Bedürfnisse. Wir planen und realisieren diese
                            Bauwerke mit Blick auf Effizienz, Funktionalität und
                            zukünftige Erweiterungsmöglichkeiten.
                        </Paragraph>
                        <Link
                            href={"/kontakt"}
                            className={buttonVariants({ variant: 'outline' })}
                        >
                            Jetzt Kontakt aufnehmen
                        </Link>
                    </div>
                </div>
            </Container>
        </Section>
    );
}

export default HallsAndOffices;
