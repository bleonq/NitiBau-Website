import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';

function Education() {
    return (
        <Section>
            <Container>
                <div className="flex flex-col items-start justify-center gap-lg">
                    <div className="flex flex-col items-start justify-center gap-lg">
                        <Heading>Ausbildung bei Niti Bau</Heading>
                        <Paragraph>
                            Entdecken Sie Ihre beruflichen Möglichkeiten mit
                            einer Ausbildung bei Niti Bau. Wir bieten eine
                            Vielzahl von Ausbildungsplätzen in unterschiedlichen
                            Bereichen des Bauwesens. Bewerben Sie sich jetzt und
                            starten Sie Ihre Karriere mit uns.
                        </Paragraph>
                        <Heading size={'sm'}>Bewerbungunterlagen</Heading>
                        <div className="relative flex items-start justify-start gap-lg">
                            <div className="bg-primary mt-[10px] w-3 h-[6px] rounded-full" />
                            <Paragraph className="w-full">Lebenslauf</Paragraph>
                        </div>{' '}
                        <div className="relative flex items-start justify-start gap-lg">
                            <div className="bg-primary mt-[10px] w-3 h-[6px] rounded-full" />
                            <Paragraph className="w-full">
                                Anschreiben
                            </Paragraph>
                        </div>{' '}
                        <div className="relative flex items-start justify-start gap-lg">
                            <div className="bg-primary mt-[10px] w-3 h-[6px] rounded-full" />
                            <Paragraph className="w-full">
                                Schulzeugnisse
                            </Paragraph>
                        </div>{' '}
                        <div className="relative flex items-start justify-start gap-lg">
                            <div className="bg-primary mt-[10px] w-3 h-[6px] rounded-full" />
                            <Paragraph className="w-full">
                                Praktikumsbescheinigungen (falls vorhanden)
                            </Paragraph>
                        </div>
                    </div>
                </div>
            </Container>
        </Section>
    );
}

export default Education;
