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
                    <Heading>Bauleitung & Kooperationen</Heading>
                    <Paragraph>
                        Erleben Sie erstklassige Bauleitung und erfolgreiche
                        Kooperationen, die über den Standard hinausgehen.
                        Entdecken Sie, wie wir durch umfassende
                        Projektverantwortung und effektive Partnerschaften
                        herausragende Bauprojekte realisieren.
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
