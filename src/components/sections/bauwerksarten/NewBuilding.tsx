import { Button, buttonVariants } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Image from 'next/image';
import Link from 'next/link';

function NewBuilding() {
    return (
        <Section>
            <Container>
                <div className="flex flex-col lg:grid lg:grid-cols-2 items-center justify-center gap-lg">
                    <div className="flex flex-col items-start justify-center gap-lg">
                        <Heading>
                            Neubau von Ein- und Mehrfamilienhäusern
                        </Heading>
                        <Paragraph>
                            Unsere Expertise im Neubau erstreckt sich über Ein-
                            und Mehrfamilienhäuser, wo wir Wohnträume von Grund
                            auf realisieren. Von modernen Stadtvillen und
                            traditionellen Einfamilienhäusern, bis zu komplexen
                            Wohnanlagen schaffen wir Lebensräume, die höchsten
                            Ansprüchen an Qualität und Funktionalität gerecht
                            werden.
                        </Paragraph>
                        <Link
                            href={"/kontakt"}
                            className={buttonVariants({ variant: 'outline' })}
                        >
                            Jetzt Kontakt aufnehmen
                        </Link>
                    </div>
                    <Image
                        width={1200}
                        height={750}
                        src={'/exmp-001.jpeg'}
                        alt="house"
                        className="rounded-md"
                    />
                </div>
            </Container>
        </Section>
    );
}

export default NewBuilding;
