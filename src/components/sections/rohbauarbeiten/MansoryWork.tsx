import { Button, buttonVariants } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Paragraph from '@/components/ui/Paragraph';
import Heading from '@/components/ui/Heading';
import Section from '@/components/ui/Section';
import Link from 'next/link';
import Image from 'next/image';

function MansoryWork() {
    return (
        <Section>
            <Container>
                <div className="flex flex-col lg:grid lg:grid-cols-2 items-center justify-center gap-lg">
                    <div className="flex flex-col items-start justify-center gap-lg">
                        <Heading>
                            Verblendmauerwerksarbeiten für individuelle und
                            ansprechende Bauvorhaben
                        </Heading>
                        <Paragraph>
                            Jedes Bauvorhaben ist einzigartig, und wir setzen
                            auf Verblendmauerwerksarbeiten, um jedem Projekt
                            eine individuelle und ansprechende Note zu
                            verleihen. Unsere erfahrenen Mitarbeiter verstehen
                            es, Materialien gekonnt zu kombinieren und
                            architektonische Akzente zu setzen.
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
                        src={'/example-mansorywork.jpeg'}
                        alt="house"
                        className="rounded-md"
                    />
                </div>
            </Container>
        </Section>
    );
}

export default MansoryWork;
