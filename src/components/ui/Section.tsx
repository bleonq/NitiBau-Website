import { cn } from '@/lib/utils'
import { FC, HTMLAttributes } from 'react'

interface SectionProps extends HTMLAttributes<HTMLDivElement> { }

const Section: FC<SectionProps> = ({ className, children, ...props }) => {

    return <section className={cn('relative overflow-hidden w-screen flex items-center justify-center py-[64px] px-[32px]', className)} {...props}>
        {children}
    </section>
}

export default Section