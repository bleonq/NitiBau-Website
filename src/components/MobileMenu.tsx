'use client';

import NavigationLink from './NavigationLink';
import { buttonVariants } from './ui/Button';
import { Sheet, SheetContent, SheetTrigger } from './ui/Sheet';
import { useState } from 'react';

export const MobileMenu = () => {
    const [open, setOpen] = useState<boolean>();

    return (
        <Sheet open={open} onOpenChange={(e) => setOpen(e)}>
            <SheetTrigger>
                <div className={buttonVariants()}>Menü</div>
            </SheetTrigger>
            <SheetContent className="bg-zinc-100 flex flex-col items-start justify-center">
                <NavigationLink
                    href={'/rohbauarbeiten-im-maurerhandwerk'}
                    onClick={(e) => setOpen(!e!)}
                >
                    Rohbaurbeiten im Maurerhandwerk
                </NavigationLink>
                <NavigationLink
                    href={'/bauwerksarten'}
                    onClick={(e) => setOpen(!e!)}
                >
                    Bauwerksarten
                </NavigationLink>
                <NavigationLink
                    href={'/bauleitung-und-kooperation'}
                    onClick={(e) => setOpen(!e!)}
                >
                    Bauleitung & Kooperationen
                </NavigationLink>
                <NavigationLink
                    href={'/partner-werden'}
                    onClick={(e) => setOpen(!e!)}
                >
                    Partner werden
                </NavigationLink>
                {/* <NavigationLink href={'/blogs'} onClick={(e) => setOpen(!e!)}>
                    Blogs
                </NavigationLink> */}
                <NavigationLink href={'/referenzen'} onClick={(e) => setOpen(!e!)}>
                    Referenzen
                </NavigationLink>
                <NavigationLink
                    href={'/ueber-nitibau'}
                    onClick={(e) => setOpen(!e!)}
                >
                    Über NitiBau
                </NavigationLink>
                <NavigationLink
                    href={'/karriere'}
                    onClick={(e) => setOpen(!e!)}
                >
                    Karriere
                </NavigationLink>
                <NavigationLink className={buttonVariants()} href={'/kontakt'} asTab>
                    Kontakt aufnehmen
                </NavigationLink>
            </SheetContent>
        </Sheet>
    );
};
