'use client';

import Image from 'next/image';
import { buttonVariants } from './ui/Button';
import Container from './ui/Container';
import { ChevronDown } from 'lucide-react';
import { HoverCard, HoverCardContent, HoverCardTrigger } from './ui/HoverCard';
import NavigationLink from './NavigationLink';
import Link from 'next/link';
import { useState } from 'react';
import { MobileMenu } from './MobileMenu';

const Navbar = ({ }) => {
    const [open, setOpen] = useState<boolean>();

    return (
        <div className="fixed z-50 flex items-center justify-center bg-white top-0 left-0 w-screen drop-shadow-md h-20">
            <Container>
                <div className="flex items-center justify-between">
                    <Link href={'/'}>
                        <Image
                            width={100}
                            height={100}
                            src={'/logo.png'}
                            alt="logo"
                            className="w-auto h-auto max-w-[90px]"
                        />
                    </Link>
                    <div className="hidden lg:flex items-center justify-center gap-lg">
                        <HoverCard
                            openDelay={250}
                            closeDelay={250}
                            onOpenChange={(e) => setOpen(e)}
                            open={open}
                        >
                            <HoverCardTrigger>
                                <div className="group cursor-pointer inline-flex items-center justify-start w-full h-10 px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap hover:bg-zinc-100 transition-all duration-300">
                                    Geschäftsbereiche{' '}
                                    <ChevronDown
                                        size={16}
                                        className="group-hover:rotate-180 transition-all duration-300"
                                    />
                                </div>
                            </HoverCardTrigger>
                            <HoverCardContent className='bg-white p-6 grid w-auto'>
                                <NavigationLink
                                    onClick={(e) => setOpen(!e!)}
                                    href={
                                        '/rohbauarbeiten-im-maurerhandwerk'
                                    }
                                >
                                    Rohbaurbeiten im Maurerhandwerk
                                </NavigationLink>
                                <NavigationLink
                                    onClick={(e) => setOpen(!e!)}
                                    href={'/bauwerksarten'}
                                >
                                    Bauwerksarten
                                </NavigationLink>
                                <NavigationLink
                                    onClick={(e) => setOpen(!e!)}
                                    href={'/bauleitung-und-kooperation'}
                                >
                                    Bauleitung & Kooperationen
                                </NavigationLink>
                            </HoverCardContent>
                        </HoverCard>
                        <NavigationLink href={'/partner-werden'} asTab>
                            Partner werden
                        </NavigationLink>
                        {/* <NavigationLink href={'/blogs'} asTab>
                            Blogs
                        </NavigationLink> */}
                        <NavigationLink href={'/referenzen'} asTab>
                            Referenzen
                        </NavigationLink>
                        <NavigationLink href={'/ueber-nitibau'} asTab>
                            Über Niti Bau
                        </NavigationLink>
                        <NavigationLink href={'/karriere'} asTab>
                            Karriere
                        </NavigationLink>{' '}
                        <NavigationLink
                            className={buttonVariants()}
                            href={'/kontakt'}
                            asTab
                        >
                            Kontakt aufnehmen
                        </NavigationLink>
                    </div>
                    <div className="lg:hidden">
                        <MobileMenu />
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default Navbar;
