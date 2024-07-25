import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';

function Worker() {
    return (
        <Section>
            <Container>
                <div className="flex flex-col items-start justify-center gap-lg">
                    <div className="flex flex-col items-start justify-center gap-lg">
                        <Heading>Arbeitnehmer bei Niti Bau</Heading>
                        <Paragraph>
                            Bauen Sie Ihre berufliche Zukunft als erfahrener
                            Arbeitnehmer bei Niti Bau. Wir suchen ständig nach
                            talentierten und motivierten Fachleuten im Bauwesen.
                            Bewerben Sie sich jetzt, und werden Sie Teil unseres
                            dynamischen Teams.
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
                                Arbeitszeugnisse
                            </Paragraph>
                        </div>{' '}
                        <div className="relative flex items-start justify-start gap-lg">
                            <div className="bg-primary mt-[10px] w-3 h-[6px] rounded-full" />
                            <Paragraph className="w-full">
                                Zertifikate/Qualifikationen
                            </Paragraph>
                        </div>
                    </div>
                </div>
            </Container>
        </Section>
    );
}

export default Worker;
