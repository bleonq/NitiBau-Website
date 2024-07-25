'use client';

import { FC, HTMLAttributes } from 'react';
// import Swiper core and required modules
import { Pagination, Scrollbar } from 'swiper/modules';

import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';

// some-inner-component.jsx
import { useSwiper } from 'swiper/react';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { TESTIMONIAL_DATA } from '@/data/testimonials';
import { cn } from '@/lib/utils';
import Card from './Card';
import Paragraph from './Paragraph';

interface SliderProps extends HTMLAttributes<HTMLDivElement> {
    slidesPerView: Array<number>;
}

const Slider: FC<SliderProps> = ({
    slidesPerView,
    className,
    children,
    ...props
}) => {
    return (
        <Swiper
            modules={[Pagination, Scrollbar]}
            spaceBetween={50}
            pagination={{ clickable: true }}
            breakpoints={{
                0: {
                    slidesPerView: slidesPerView[0],
                },
                1024: {
                    slidesPerView: slidesPerView[1],
                },
                1280: {
                    slidesPerView: slidesPerView[2],
                },
            }}
        >
            <SlidePrevButton className="absolute top-0 right-0 -translate-x-10 z-10" />
            <SlideNextButton className="absolute top-0 right-0 z-10" />
            {children}
        </Swiper>
    );
};

export default Slider;

interface SlidePrevButtonProps extends HTMLAttributes<HTMLDivElement> {}

const SlidePrevButton: FC<SlidePrevButtonProps> = ({ className }) => {
    const swiper = useSwiper();

    return (
        <button
            className={cn(
                'inline-flex items-center justify-center gap-sm bg-white rounded-md',
                className
            )}
            onClick={() => swiper.slidePrev()}
        >
            <ChevronLeftIcon className="text-primary" size={32} />
        </button>
    );
};

interface SlideNextButtonProps extends HTMLAttributes<HTMLDivElement> {}

const SlideNextButton: FC<SlideNextButtonProps> = ({ className, ...props }) => {
    const swiper = useSwiper();

    return (
        <button
            className={cn(
                'inline-flex items-center justify-center gap-sm bg-white rounded-md',
                className
            )}
            onClick={() => swiper.slideNext()}
        >
            <ChevronRightIcon className="text-primary" size={32} />
        </button>
    );
};
