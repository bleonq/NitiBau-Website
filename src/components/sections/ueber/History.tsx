import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';

function History() {
    return (
        <Section>
            <Container>
                <Card>
                    <Heading size={"sm"} className="bg-white lg:p-6 lg:rounded-md max-w-prose">
                        Die 2008 gegründete Niti Bau GmbH, geleitet von Tasim
                        Mehmeti, mit dem Ziel gegründet, Wohnträume zu
                        verwirklichen. Über ein Jahrzehnt haben Qualität,
                        Innovation und Familientradition unser Wirken in der
                        Baubranche bestimmt. 2018 übernahm Leonit
                        Mehmeti die Rolle des Betriebsleiters,
                        die frische Ideen einbringt und unsere Dienstleistungen.
                    </Heading>
                </Card>
            </Container>
        </Section>
    );
}

export default History;
