import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Skewed from '@/components/ui/divider/Skewed';
import { VALUES_DATA } from '@/data/values';

function Values() {
    return (
        <Section>
            <Skewed variant={'down'} className="bg-gray-300" />
            <Container>
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-lg">
                    <Card className="bg-gradient-to-r from-primary to-secondary">
                        <Heading className="text-white">Unsere Werte</Heading>
                    </Card>
                    {VALUES_DATA.map((i, key) => (
                        <Card
                            key={key}
                            className="group hover:bg-zinc-100 transition-all duration-300"
                        >
                            <div className="p-1 rounded-md border border-transparent group-hover:border-primary group-hover:bg-white group-hover:text-primary group-hover:shadow-lg">
                                {i.icon}
                            </div>
                            <Heading size={'sm'}>{i.title}</Heading>
                            <Paragraph>{i.description}</Paragraph>
                        </Card>
                    ))}
                </div>
            </Container>
        </Section>
    );
}

export default Values;
