import { Button, buttonVariants } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
    return (
        <Section variant={'intro'}>
            <Container>
                <div className="grid lg:grid-cols-2 items-center justify-center gap-lg">
                    <div className="flex flex-col items-start justify-center gap-lg">
                        <Heading>Wir bauen Ihre Zukunft</Heading>
                        <Paragraph>
                            Herzlich willkommen bei Niti Bau GmbH, Ihrem Partner
                            für individuelle Wohnträume! Wir bauen nicht nur
                            Gebäude, sondern bauen ihre die Zukunft nach Ihrer
                            Vorstellung. Entdecken Sie unsere einzigartigen
                            Bauprojekte und erleben Sie Qualität, Innovation und
                            Nachhaltigkeit.
                        </Paragraph>
                        <Link
                            href={"/kontakt"}
                            className={buttonVariants()}
                        >
                            Jetzt Kontakt aufnehmen
                        </Link>
                    </div>
                    <Image
                        width={1200}
                        height={750}
                        src={'/hero-image.png'}
                        alt="house"
                        className="rounded-md"
                    />
                </div>
            </Container>
        </Section>
    );
}
