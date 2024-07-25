import { Button, buttonVariants } from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import { BLOGS_DATA } from '@/data/collections/blogs';
import Image from 'next/image';
import Link from 'next/link';

function Intro() {
    return (
        <Section variant={'intro'}>
            <Container>
                <div className="grid grid-rows-5 items-start justify-start gap-lg">
                    {BLOGS_DATA.map((i, key) => (
                        <Card
                            key={key}
                            className="lg:grid lg:grid-cols-2 h-full border border-primary bg-gradient-to-r from-zinc-50 to-white lg:pl-0 lg:py-0"
                        >
                            <div className="relative w-full h-full min-h-[200px]">
                                <Image
                                    fill
                                    src={i.intro.imgSrc}
                                    alt={i.intro.imgAlt}
                                    className="object-cover"
                                />
                            </div>
                            <div className="flex flex-col items-start justify-center gap-lg py-6">
                                <Heading size={'sm'}>{i.intro.title}</Heading>
                                <Paragraph>{i.intro.text}</Paragraph>
                                <Link
                                    href={i.param}
                                    className={buttonVariants()}
                                >
                                    Zum Blog
                                </Link>
                            </div>
                        </Card>
                    ))}
                </div>
            </Container>
        </Section>
    );
}

export default Intro;
