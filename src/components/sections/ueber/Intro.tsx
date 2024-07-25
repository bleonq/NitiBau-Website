import { buttonVariants } from '@/components/ui/Button';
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
                    <Heading>Unsere Vision</Heading>
                    <Paragraph>
                        Willkommen bei Niti Bau GmbH, wo Tradition, Innovation
                        und Familienwerte Hand in Hand gehen. Unsere Vision ist
                        geprägt von einem tiefen Engagement für individuelle
                        Kundenzufriedenheit. Als Familienunternehmen, geführt
                        von Tasim Mehmeti, dem Inhaber, und seinem Sohn Leonit
                        Mehmeti, dem operativen Geschäftsführer, verstehen wir
                        die Bedürfnisse unserer Kunden und arbeiten
                        kontinuierlich daran diese reibungslos sowie spezifisch
                        nach Ihren Vorstellungen zur Realität werden zu lassen.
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
