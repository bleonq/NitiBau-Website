import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Skewed from '@/components/ui/divider/Skewed';
import Image from 'next/image';

function Leonidt() {
    return (
        <Section className="bg-gray-50">
            <Skewed className="bg-gray-100" />
            <Container>
                <div className="flex flex-col xl:grid xl:grid-cols-2 items-start justify-center gap-lg">
                    <Card>
                        <Heading>Leonidt Mehmeti</Heading>
                        <Paragraph>
                            In unserer familiär geführten Firma ist Leonit Mehmeti als Betriebsleiter maßgeblich an der Steuerung des Tagesgeschäfts beteiligt. Gemeinsam mit seinem Vater arbeitet er engagiert daran, sicherzustellen, dass jedes Bauvorhaben unseren hohen Qualitätsstandards und den Erwartungen unserer Kunden entspricht. Leonits technisches Know-how und sein Streben nach innovativen Bauweisen prägen jedes Projekt und bringen die langjährige Tradition und die familiären Werte unseres Unternehmens zum Ausdruck.
                        </Paragraph>
                    </Card>
                    <Card className="p-0">
                        <div className="w-full h-1/2 bg-primary absolute bottom-0 rounded-md" />
                        <Image
                            src={'/images/leonidt.png'}
                            alt="leonidt-memethi"
                            width={600}
                            height={910}
                            className="z-10"
                        />
                    </Card>
                </div>
            </Container>
        </Section>
    );
}

export default Leonidt;
