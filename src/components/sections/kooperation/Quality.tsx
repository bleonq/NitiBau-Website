import { Button, buttonVariants } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Image from 'next/image';
import Link from 'next/link';

function Quality() {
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
                        <Heading>
                            Qualität über den eigenen Tätigkeitsbereich hinaus
                        </Heading>
                        <Paragraph>
                            Unsere Verpflichtung zur Qualität geht über den
                            eigenen Tätigkeitsbereich hinaus. Durch die
                            Übernahme der Bauleitung und die Koordination
                            verschiedener Gewerke stellen wir sicher, dass alle
                            Aspekte Ihres Projekts perfekt aufeinander
                            abgestimmt sind. Das Ergebnis ist eine nahtlose
                            Ausführung, die den höchsten Qualitätsansprüchen
                            gerecht wird.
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

export default Quality;
