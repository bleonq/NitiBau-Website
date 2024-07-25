import { FC } from 'react'
import { cn } from '@/lib/utils'
import { HTMLAttributes } from 'react'

interface ContainerProps extends HTMLAttributes<HTMLDivElement> { }

const Container: FC<ContainerProps> = ({ className, children, ...props }) => {
    return <div className={cn('w-full max-w-[1440px] mx-auto', className)} {...props}>{children}</div>
}

export default Container