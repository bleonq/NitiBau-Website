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
                    <Heading>Partner werden</Heading>
                    <Paragraph>
                        Willkommen bei Niti Bau – Ihr Schlüssel zu erfolgreichen
                        Partnerschaften im Bauwesen. Bei uns haben Sie die
                        Möglichkeit, auf verschiedene Weisen als Partner
                        einzusteigen, sei es als Auftraggeber oder als
                        Arbeitnehmer. Entdecken Sie die Vorteile einer
                        Zusammenarbeit mit uns.
                    </Paragraph>
                    <Link
                        href={"/partner-werden/anfrage"}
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
