import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { FC, HTMLAttributes } from 'react';

interface NavigationLinkProps extends HTMLAttributes<HTMLAnchorElement> {
    href: string;
    asTab?: boolean;
}

const NavigationLink: FC<NavigationLinkProps> = ({
    href,
    asTab,
    className,
    children,
    ...props
}) => {
    return (
        <Link
            href={href}
            className={cn(
                'group inline-flex items-center justify-start w-full h-10 px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap hover:bg-zinc-100 transition-all duration-300',
                className
            )}
            {...props}
        >
            {children}
            {asTab ? null : <ChevronRight size={16} className="text-primary" />}
        </Link>
    );
};

export default NavigationLink;
