import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import { Blog } from '@/types/Blog';
import Image from 'next/image';

import { FC } from 'react';

interface IntroProps {
    data: Blog;
}

const Intro: FC<IntroProps> = ({ data }) => {
    return (
        <Section className="shadow-lg" variant={'intro'}>
            <Container>
                <div className="relative flex flex-col lg:grid grid-cols-2 items-center justify-center gap-lg">
                    <div className="relative flex flex-col items-start justify-center gap-lg">
                        <Heading>{data.intro.title}</Heading>
                        <Paragraph>{data.intro.text}</Paragraph>
                    </div>
                    <div className="relative w-full h-full">
                        <Image
                            fill
                            src={data.intro.imgSrc}
                            alt={data.intro.imgAlt}
                            style={{ objectFit: 'cover' }}
                        />
                    </div>
                </div>
            </Container>
        </Section>
    );
};

export default Intro;
