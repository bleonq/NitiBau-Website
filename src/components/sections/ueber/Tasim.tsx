import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Skewed from '@/components/ui/divider/Skewed';
import Image from 'next/image';

function Tasim() {
    return (
        <Section className="bg-gray-100">
            <Skewed variant={'up'} className="bg-white" />
            <Container>
                <div className="flex flex-col-reverse xl:grid xl:grid-cols-2 items-start justify-center gap-lg">
                    <Card className="p-0">
                        <div className="w-full h-1/2 bg-primary absolute bottom-0 rounded-md" />
                        <Image
                            src={'/images/tasim.png'}
                            alt="tasim-memethi"
                            width={600}
                            height={910}
                            className="z-10"
                        />
                    </Card>
                    <Card>
                        <Heading>Tasim Mehmeti</Heading>
                        <Paragraph>
                            Als wahrer Handwerker der alten Schule verkörpert unser Geschäftsführer das Beste aus Tradition und Innovation. Seine Ruhe und seine Fachkompetenz bilden das Rückgrat unserer Arbeit bei Niti Bau GmbH.
                            Mit seiner langen Erfahrung schafft er eine Atmosphäre der Klarheit und Ordnung, die sich in jedem unserer Bauprojekte widerspiegelt. Seine Führung und sein Engagement für höchste Standards sind der Schlüssel zu unserem Erfolg und der Zufriedenheit unserer Kunden.
                        </Paragraph>
                    </Card>
                </div>
            </Container>
        </Section>
    );
}

export default Tasim;
