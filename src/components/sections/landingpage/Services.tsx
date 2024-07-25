'use client';

import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import { SERVICES_DATA } from '@/data/services';
import { useState } from 'react';

function Services() {
    const [index, setIndex] = useState(0);

    const handleMouseEnter = (key: number) => {
        setIndex(key);
    };

    return (
        <Section className="bg-primary">
            <Container className="flex flex-col items-start justify-center gap-lg">
                <Heading className="text-white">
                    Unsere Geschäftsbereiche
                </Heading>
                <div className="bg-white p-6 rounded-md flex flex-col items-start justify-center gap-lg">
                    <div className="grid lg:grid-cols-[35fr_65fr] items-start justify-center gap-lg">
                        <div className="grid items-center justify-stretch gap-lg">
                            {SERVICES_DATA.map((i, key) => (
                                <div
                                    key={key}
                                    onMouseEnter={() => handleMouseEnter(key)}
                                    className={`p-3 rounded-md cursor-pointer border w-full transition-all duration-300 ${
                                        index === key
                                            ? 'shadow-lg border-primary'
                                            : 'border-gray-300'
                                    }`}
                                >
                                    <Paragraph className="font-semiboldbold">
                                        {i.title}
                                    </Paragraph>
                                </div>
                            ))}
                        </div>{' '}
                        <div className="grid items-center justify-start gap-lg ">
                            <Card className="bg-white">
                                <div className="text-primary">
                                    {SERVICES_DATA[index].icon}
                                </div>
                                <Heading size={'sm'}>
                                    {SERVICES_DATA[index].title}
                                </Heading>
                                {SERVICES_DATA[index].bulletPoints.map(
                                    (i, key) => (
                                        <div
                                            key={key}
                                            className="relative flex items-start justify-start gap-lg"
                                        >
                                            <div className="bg-primary mt-[10px] w-3 h-[6px] rounded-full" />
                                            <Paragraph className="w-full">
                                                {i.text}
                                            </Paragraph>
                                        </div>
                                    )
                                )}
                            </Card>
                        </div>
                    </div>
                </div>
            </Container>
        </Section>
    );
}

export default Services;
