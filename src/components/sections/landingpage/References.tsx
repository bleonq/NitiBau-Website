'use client';

import { buttonVariants } from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Slider from '@/components/ui/Slider';
import { REFERENCES_DATA } from '@/data/references';
import { cn } from '@/lib/utils';
import { ArrowBigRightDashIcon, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { SwiperSlide } from 'swiper/react';

function References() {
    return (
        <Section>
            <Container className="px-0">
                <div className="flex flex-col gap-lg">
                    <Container>
                        <div className="flex flex-col items-start justify-center gap-lg">
                            <Heading>Referenzen</Heading>
                            <Paragraph>
                                Unser Unternehmen ist darauf spezialisiert,
                                hochwertige Bauprojekte zu realisieren, sei es
                                im Wohn- oder Gewerbesegment. Wir legen größten
                                Wert darauf, dass jeder Bauauftrag nach den
                                höchsten Standards abgeschlossen wird. Deine
                                Zufriedenheit steht dabei im Mittelpunkt.
                            </Paragraph>
                            <Link
                                href={'/referenzen'}
                                className={buttonVariants()}
                            >
                                Zu den Referenzen
                            </Link>
                        </div>
                    </Container>
                    <Container className="bg-gray-100 shadow-lg py-9 rounded-md">
                        <Slider slidesPerView={[1, 1.5, 1.5]}>
                            {REFERENCES_DATA.map((i, key) => (
                                <SwiperSlide key={key} className="py-16">
                                    <Card className="group relative bg-white shadow-lg">
                                        <Heading size={'sm'}>
                                            {i.projectName}
                                        </Heading>
                                        <div className="flex flex-col xl:flex-row items-start justify-start w-full gap-lg">
                                            <div className="relative w-full sm:min-w-[400px] max-w-[400px] h-[350px] rounded-md overflow-hidden shadow-lg">
                                                <Image
                                                    fill
                                                    src={i.images[0].imgSrc}
                                                    alt={i.images[0].imgAlt}
                                                    className="object-cover lg:group-hover:scale-105 transition-transform duration-300"
                                                />
                                            </div>
                                            <div className="flex flex-col items-start justify-center h-full gap-lg">
                                                <div className="flex items-start justify-start gap-lg">
                                                    <div className="flex flex-col items-start justify-center gap-md">
                                                        <Paragraph size={'sm'} className='font-bold'>
                                                            Bauort
                                                        </Paragraph>
                                                        <Paragraph
                                                            size={'sm'}
                                                            className="py-[2px] rounded-md bg-white"
                                                        >
                                                            {i.location}
                                                        </Paragraph>
                                                    </div>{' '}
                                                    <div className="flex flex-col items-start justify-center gap-md">
                                                        <Paragraph size={'sm'} className='font-bold'>
                                                            Geschäftsbereiche
                                                        </Paragraph>
                                                        {i.services.map(
                                                            (i, key) => (
                                                                <Paragraph
                                                                    key={key}
                                                                    size={'sm'}
                                                                    className="rounded-md bg-white"
                                                                >
                                                                    {i.title}
                                                                </Paragraph>
                                                            )
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="flex flex-col items-start justify-center">
                                                    <Link
                                                        href="/referenzen"
                                                        className={cn(buttonVariants({ size: "noPadding", variant: 'link' }), "mt-[20px] text-blue-500/80")}
                                                    >
                                                        Zu den Referenzen
                                                        <ChevronRight
                                                            size={16}
                                                        />
                                                    </Link>{' '}
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                </SwiperSlide>
                            ))}{' '}
                        </Slider>
                    </Container>
                    <div className="mx-auto px-6">
                        <Link
                            href={'/referenzen'}
                            className={`gap-sm sm:hidden w-full -translate-y-full ${buttonVariants()}`}
                        >
                            Mehr <ArrowBigRightDashIcon />
                        </Link>
                    </div>
                </div>
            </Container >
        </Section >
    );
}

export default References;
