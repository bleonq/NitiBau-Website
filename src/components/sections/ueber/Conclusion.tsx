import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Skewed from '@/components/ui/divider/Skewed';
import { QuoteIcon } from 'lucide-react';
import Image from 'next/image';

function Conclusion() {
    return (
        <Section>
            <Skewed className="bg-gray-50" />
            <Container className="flex flex-col items-center justify-center gap-lg">
                <div className='relative'>
                    <Card className='absolute -top-4 -translate-y-1/2 -left-4 -translate-x-1/2 bg-primary'>
                        <QuoteIcon size={32} className='text-white' />
                    </Card>
                    <Card className="shadow-lg bg-white">
                        <Paragraph>
                            Seit über einem Jahrzehnt stehen wir als Betrieb für
                            bedingungslose Kundenbetreuung und Qualität ein.
                            Gegründet von Tasim Mehmeti, wird es Heute als
                            Familienunternehmen in der 2. Generation gemeinsam mit
                            Leonit Mehmeti geführt.
                        </Paragraph>
                    </Card>
                </div>
            </Container>
        </Section>
    );
}

export default Conclusion;
