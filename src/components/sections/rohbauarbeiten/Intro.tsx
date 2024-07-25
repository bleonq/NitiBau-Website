import { Button, buttonVariants } from '@/components/ui/Button';
import Heading from '@/components/ui/Heading';
import Container from '@/components/ui/Container';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Link from 'next/link';

function Intro() {
    return (
        <Section variant={'intro'}>
            <Container>
                <div className="flex flex-col items-start justify-center gap-lg">
                    <Heading>Rohbaurbeiten im Maurerhandwerk</Heading>
                    <Paragraph>
                        Tauchen Sie ein in die Grundlagen solider Bauwerke.
                        Unsere Rohbaurbeiten im Maurerhandwerk legen den
                        stabilen Grundstein für Ihr Bauprojekt. Erfahren Sie,
                        wie wir durch Fachkenntnisse und Erfahrung eine
                        zuverlässige Basis für Wohn- und Gewerbebauten schaffen.
                    </Paragraph>
                    <Link
                        href={"/kontakt"}
                        className={buttonVariants()}
                    >
                        Jetzt Kontakt aufnehmen
                    </Link>
                </div>
            </Container>
        </Section>
    );
}

export default Intro;
