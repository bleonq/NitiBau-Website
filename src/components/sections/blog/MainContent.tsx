import { buttonVariants } from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import { Blog } from '@/types/Blog';
import { FC } from 'react';
import Link from 'next/link';

interface MainContentProps {
    data: Blog;
}

const MainContent: FC<MainContentProps> = ({ data }) => {
    return (
        <Section>
            <Container className="max-w-3xl">
                <div className="flex flex-col items-start justify-center gap-lg">
                    {data.mainContent.map((i, key) => (
                        <div
                            key={key}
                            className="flex flex-col items-start justify-center gap-lg"
                        >
                            <Paragraph className="text-primary italic">
                                {i.title}
                            </Paragraph>
                            {i.subTopic.map((i, key) => (
                                <div
                                    key={key}
                                    className="flex flex-col items-start justify-center gap-lg"
                                >
                                    <Heading size={'sm'}>{i.title}</Heading>
                                    <Paragraph>{i.text}</Paragraph>
                                </div>
                            ))}
                        </div>
                    ))}
                    <Card className="bg-primary shadow-2xl">
                        <div className="flex flex-col items-start justify-center gap-lg">
                            <Paragraph className="text-white">
                                {data.conclusion.text}
                            </Paragraph>
                            <Link
                                href={"/kontakt"}
                                className={buttonVariants()}
                            >
                                Jetzt Kontakt aufnehmen
                            </Link>
                        </div>
                    </Card>
                </div>
            </Container>
        </Section>
    );
};

export default MainContent;
