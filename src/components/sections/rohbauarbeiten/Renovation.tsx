import { buttonVariants } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Image from 'next/image';
import Link from 'next/link';

function Renovation() {
    return (
        <Section>
            <Container>
                <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 items-center justify-center gap-lg">
                    <Image
                        width={1200}
                        height={750}
                        src={'/example-renovation.webp'}
                        alt="house"
                        className="rounded-md"
                    />
                    <div className="flex flex-col items-start justify-center gap-lg">
                        <Heading>
                            Sanierungs- und Kernsanierungsarbeiten zur
                            Wiederherstellung und Modernisierung
                        </Heading>
                        <Paragraph>
                            Von Sanierungsprojekten bis hin zu umfassenden
                            Kernsanierungen sind wir Ihr Partner für die
                            Wiederherstellung und Modernisierung bestehender
                            Bauwerke. Unsere Arbeiten stehen im Zeichen von
                            Qualität und Langlebigkeit.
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

export default Renovation;
