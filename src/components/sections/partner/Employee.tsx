import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';

function Employee() {
    return (
        <Section>
            <Container>
                <div className="flex flex-col items-start justify-center gap-lg">
                    <div className="flex flex-col items-start justify-center gap-lg">
                        <Heading>
                            2. Als Arbeitnehmer: Mit Niti Bau zusammenarbeiten
                        </Heading>
                        <Paragraph>
                            Werden Sie Teil unseres Netzwerks als
                            selbstständiger Arbeitnehmer und übernehmen Sie
                            Bauaufträge teilweise oder komplett. Profitieren Sie
                            von einer flexiblen Zusammenarbeit und spannenden
                            Projektmöglichkeiten.
                        </Paragraph>
                        <Heading size={'sm'}>
                            Warum als Arbeitnehmer mit uns zusammenarbeiten?
                        </Heading>
                        <div className="relative flex items-start justify-start gap-lg">
                            <div className="bg-primary mt-[10px] w-3 h-[6px] rounded-full" />
                            <Paragraph className="w-full">
                                Vielseitige Projekte: Erhalten Sie Zugang zu
                                einer Vielzahl von Bauvorhaben und erweitern Sie
                                Ihren Erfahrungsschatz.
                            </Paragraph>
                        </div>{' '}
                        <div className="relative flex items-start justify-start gap-lg">
                            <div className="bg-primary mt-[10px] w-3 h-[6px] rounded-full" />
                            <Paragraph className="w-full">
                                Flexible Zusammenarbeit: Arbeiten Sie als
                                selbstständiger Partner, abgestimmt auf Ihre
                                Verfügbarkeit und Fachkompetenzen.
                            </Paragraph>
                        </div>{' '}
                        <div className="relative flex items-start justify-start gap-lg">
                            <div className="bg-primary mt-[10px] w-3 h-[6px] rounded-full" />
                            <Paragraph className="w-full">
                                Fairer Ausgleich: Wir honorieren Ihre Leistungen
                                angemessen und bieten attraktive
                                Vergütungsmodelle.
                            </Paragraph>
                        </div>
                    </div>
                </div>
            </Container>
        </Section>
    );
}

export default Employee;
