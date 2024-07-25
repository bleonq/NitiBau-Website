import { buttonVariants } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Image from 'next/image';
import Link from 'next/link';

function Expertise() {
    return (
        <Section>
            <Container>
                <div className="flex flex-col lg:grid lg:grid-cols-2 items-center justify-center gap-lg">
                    <div className="flex flex-col items-start justify-center gap-lg">
                        <Heading>
                            Umfassende Expertise in Beton- und Rohbauarbeiten
                        </Heading>
                        <Paragraph>
                            Unsere Rohbaurbeiten im Maurerhandwerk zeichnen sich
                            durch eine umfassende Expertise in Beton- und
                            Rohbauarbeiten aus. Wir legen den Grundstein für
                            solide Bauwerke und sorgen für eine stabile Basis,
                            auf der wir aufbauen können.
                        </Paragraph>
                        <Link
                            href={"/kontakt"}
                            className={buttonVariants({ variant: 'outline' })}
                        >
                            Jetzt Kontakt aufnehmen
                        </Link>
                    </div>
                    <Image
                        width={1200}
                        height={750}
                        src={'/example-rohbauarbeiten.jpeg'}
                        alt="house"
                        className="rounded-md"
                    />
                </div>
            </Container>
        </Section>
    );
}

export default Expertise;
