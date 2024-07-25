import { Button, buttonVariants } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Link from 'next/link';

function Intro() {
    return (
        <Section variant={'intro'}>
            <Container>
                <div className="flex flex-col items-start justify-center gap-lg">
                    <Heading>Bauwerksarten</Heading>
                    <Paragraph>
                        Vom Neubau eleganter Wohnhäuser bis zum Bau von
                        Gewerbegebäuden – erkunden Sie unsere breite Palette von
                        Bauwerksarten. Erfahren Sie, wie wir durch
                        Vielseitigkeit und Fachkenntnisse einzigartige
                        architektonische Lösungen schaffen.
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
