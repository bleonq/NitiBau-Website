import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/Accordion';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import { FAQ_DATA } from '@/data/faq';

function Faq() {
    return (
        <Section>
            <Container>
                <div className="flex flex-col items-start justify-center gap-lg">
                    <Heading>Häufig gestellte Fragen</Heading>
                    <Accordion
                        type="single"
                        collapsible
                        defaultValue="item-0"
                        className="w-full"
                    >
                        {FAQ_DATA.map((i, key) => (
                            <AccordionItem key={key} value={`item-${key}`}>
                                <AccordionTrigger>
                                    <Heading size={'sm'}>{i.question}</Heading>
                                </AccordionTrigger>
                                <AccordionContent>
                                    <Paragraph>{i.answer}</Paragraph>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </Container>
        </Section>
    );
}

export default Faq;
