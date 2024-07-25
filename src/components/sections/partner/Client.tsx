import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';

function Client() {
    return (
        <Section>
            <Container>
                <div className="flex flex-col items-start justify-center gap-lg">
                    <div className="flex flex-col items-start justify-center gap-lg">
                        <Heading>
                            1. Als Auftraggeber: Aufträge vergeben
                        </Heading>
                        <Paragraph>
                            Vertrauen Sie als Architekten- oder Ingenieurbüro auf unser können. Unser Bauunternehmen übernimmt die vollständige Durchführung Ihrer Planungs- und Bauprojekte, während wir die gesamte Verantwortung für den Bauprozess übernehmen.
                        </Paragraph>
                        <Heading size={'sm'}>
                            Warum mit uns als Auftraggeber zusammenarbeiten?
                        </Heading>
                        <div className="relative flex items-start justify-start gap-lg">
                            <div className="bg-primary mt-[10px] w-3 h-[6px] rounded-full" />
                            <Paragraph className="w-full">
                                Kapazitätserweiterung: Profitieren Sie von
                                unserer professionellen Unterstützung, um
                                Projekte termingerecht abzuschließen.
                            </Paragraph>
                        </div>{' '}
                        <div className="relative flex items-start justify-start gap-lg">
                            <div className="bg-primary mt-[10px] w-3 h-[6px] rounded-full" />
                            <Paragraph className="w-full">
                                Qualität und Effizienz: Unsere Erfahrung im
                                Bauwesen gewährleistet hochwertige Ergebnisse
                                und effiziente Prozesse.
                            </Paragraph>
                        </div>{' '}
                        <div className="relative flex items-start justify-start gap-lg">
                            <div className="bg-primary mt-[10px] w-3 h-[6px] rounded-full" />
                            <Paragraph className="w-full">
                                Flexibilität: Arbeiten Sie mit einem
                                zuverlässigen Partner zusammen, der sich an die
                                Bedürfnisse von Planungs- und Ingenieurbüros
                                anpasst.
                            </Paragraph>
                        </div>
                    </div>
                </div>
            </Container>
        </Section>
    );
}

export default Client;
