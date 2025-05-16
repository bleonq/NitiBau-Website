import Link from 'next/link';
import Container from './ui/Container';
import Section from './ui/Section';
import Image from 'next/image';
import { buttonVariants } from './ui/Button';

function Footer() {
    return (
        <Section className="bg-gray-100 border-t border-primary">
            <Container>
                <div className="flex flex-col items-center justify-center gap-lg pb-6">
                    <Link href={'/'}>
                        <Image
                            width={100}
                            height={100}
                            src={'/logo.png'}
                            alt="logo"
                            className="w-auto h-auto max-w-[90px]"
                        />
                    </Link>
                    <div className="flex flex-col sm:grid grid-cols-3 lg:grid-cols-5 items-center justify-center gap-lg">
                        <Link
                            className={`w-full bg-white ${buttonVariants({
                                variant: 'link',
                            })}`}
                            href={'/partner-werden'}
                        >
                            Partner werden
                        </Link>
                        {/* <Link
                            className={`w-full bg-white ${buttonVariants({
                                variant: 'link',
                            })}`}
                            href={'/blogs'}
                        >
                            Blogs
                        </Link> */}
                        <Link
                            className={`w-full bg-white ${buttonVariants({
                                variant: 'link',
                            })}`}
                            href={'/referenzen'}
                        >
                            Referenzen
                        </Link>
                        <Link
                            className={`w-full bg-white ${buttonVariants({
                                variant: 'link',
                            })}`}
                            href={'/ueber-nitibau'}
                        >
                            Über Niti Bau
                        </Link>
                        <Link
                            className={`w-full bg-white ${buttonVariants({
                                variant: 'link',
                            })}`}
                            href={'/karriere'}
                        >
                            Karriere
                        </Link>
                        <Link
                            className={`w-full bg-white ${buttonVariants({
                                variant: 'link',
                            })}`}
                            href={'/kontakt'}
                        >
                            Kontakt aufnehmen
                        </Link>
                    </div>
                </div>
            </Container>
            <div className="w-screen mx-auto py-6 absolute bottom-0 left-0 ">
                <div className="container mx-auto md:px-0">
                    <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-2">
                        <p className="text-[13px] text-slate-700 font-light text-center sm:text-left">
                            © {new Date().getFullYear()} Niti Bau - Wir bauen Ihre Zukunft
                        </p>
                        <div className="flex items-center justify-center gap-3">
                            <Link
                                href={'/datenschutz'}
                                className="text-slate-700 text-[12px] lg:text-[13px] hover:text-black transition-all duration-300"
                            >
                                Datenschutzerklärung
                            </Link>{' '}
                            <Link
                                href={'/impressum'}
                                className="text-slate-700 text-[12px] lg:text-[13px] hover:text-black transition-all duration-300"
                            >
                                Impressum
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}

export default Footer;
