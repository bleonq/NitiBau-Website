import { Button, buttonVariants } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Image from 'next/image';
import Link from 'next/link';

function Precise() {
    return (
        <Section>
            <Container>
                <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 items-center justify-center gap-lg">
                    <Image
                        width={1200}
                        height={750}
                        src={'/example-precise.jpeg'}
                        alt="house"
                        className="rounded-md"
                    />
                    <div className="flex flex-col items-start justify-center gap-lg">
                        <Heading>
                            Präzise Innen- und Außenputzarbeiten für ästhetische
                            Optik und Isolierung
                        </Heading>
                        <Paragraph>
                            Die Gestaltung Ihrer Räume liegt uns am Herzen.
                            Unsere präzisen Innen- und Außenputzarbeiten
                            verleihen nicht nur eine ästhetische Optik, sondern
                            dienen auch dem Schutz und der optimalen Isolierung.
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

export default Precise;
