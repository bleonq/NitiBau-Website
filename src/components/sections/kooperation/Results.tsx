import { Button, buttonVariants } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Image from 'next/image';
import Link from 'next/link';

function Results() {
    return (
        <Section>
            <Container>
                <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 items-center justify-center gap-lg">
                    <Image
                        width={1200}
                        height={750}
                        src={'/exmp-4.jpeg'}
                        alt="house"
                        className="rounded-md"
                    />
                    <div className="flex flex-col items-start justify-center gap-lg">
                        <Heading>
                            Erfolgreiche Kooperationen für herausragende
                            Ergebnisse
                        </Heading>
                        <Paragraph>
                            Kooperationen spielen eine zentrale Rolle in unserem
                            Ansatz. Durch erfolgreiche Partnerschaften mit
                            Architekten, Ingenieuren und anderen Bauprofis
                            gewährleisten wir, dass Ihr Projekt von einem
                            Netzwerk hochqualifizierter Fachleute profitiert.
                            Diese Zusammenarbeit ermöglicht es uns, innovative
                            Lösungen zu entwickeln und die neuesten
                            Branchentrends zu integrieren.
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

export default Results;
