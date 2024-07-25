import { Button, buttonVariants } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Image from 'next/image';
import Link from 'next/link';

function Leading() {
    return (
        <Section>
            <Container>
                <div className="flex flex-col lg:grid lg:grid-cols-2 items-center justify-center gap-lg">
                    <div className="flex flex-col items-start justify-center gap-lg">
                        <Heading>Projekte mit umfassender Bauleitung</Heading>
                        <Paragraph>
                            Unsere Bauleitungsdienstleistungen gehen über das
                            eigentliche Bauen hinaus. Wir übernehmen die
                            umfassende Verantwortung für die effiziente
                            Umsetzung Ihres Bauprojekts. Von der Planung bis zur
                            Fertigstellung gewährleisten wir, dass jeder Schritt
                            termingerecht und gemäß höchsten Qualitätsstandards
                            ausgeführt wird.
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
                        src={'/exmp-3.png'}
                        alt="house"
                        className="rounded-md"
                    />
                </div>
            </Container>
        </Section>
    );
}

export default Leading;
