'use client';

import Container from '@/components/ui/Container';
import Section from '@/components/ui/Section';
import { TESTIMONIAL_DATA } from '@/data/testimonials';
import Paragraph from '@/components/ui/Paragraph';
import Card from '@/components/ui/Card';
import Heading from '@/components/ui/Heading';

function Testimonials() {
    return (
        <Section>
            <Container>
                <Heading className="text-black mb-[20px]">Kundenstimmen</Heading>
                <div className="bg-primary rounded-md p-6 grid lg:grid-cols-3 gap-[20px]">
                    {TESTIMONIAL_DATA.map((i, key) => (
                        <Card key={key} className="bg-white drop-shadow-lg">
                            <Paragraph>{i.fullName}</Paragraph>
                            <Paragraph>{i.quote}</Paragraph>
                        </Card>
                    ))}
                </div>
            </Container>
        </Section>
    );
}

export default Testimonials;
