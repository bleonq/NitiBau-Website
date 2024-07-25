import { Button, buttonVariants } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Image from 'next/image';
import Link from 'next/link';

function Intro() {
    return (
        <Section variant={'intro'}>
            <Container>
                <div className="flex flex-col items-start justify-center gap-lg">
                    <Image
                        width={64}
                        height={64}
                        src={'/careers-icon.svg'}
                        alt="niti-bau-careers-icon"
                    />
                    <Heading>Karriere</Heading>
                    <Paragraph>
                        Willkommen bei Niti Bau GmbH, wo Talent und Leidenschaft
                        für den Bau von Traumwohnheimen aufeinandertreffen. Als
                        expandierendes Familienunternehmen sind wir stets auf
                        der Suche nach engagierten und qualifizierten
                        Fachkräften, die unsere Werte teilen. Hier haben Sie die
                        Möglichkeit, sich beruflich weiterzuentwickeln und Teil
                        eines dynamischen Teams zu werden, das Exzellenz in
                        jedem Bauprojekt anstrebt.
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
