import { Button, buttonVariants } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Image from 'next/image';
import Link from 'next/link';

function Versatile() {
    return (
        <Section>
            <Container>
                <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 items-center justify-center gap-lg">
                    <Image
                        width={1200}
                        height={750}
                        src={'/exmp-4.jpeg'}
                        alt="house"
                        className="rounded-md"
                    />
                    <div className="flex flex-col items-start justify-center gap-lg">
                        <Heading>Vielseitigkeit in Bauwerksarten</Heading>
                        <Paragraph>
                            Wir sind stolz darauf, eine breite Vielfalt von
                            Bauwerksarten abzudecken, von privaten Residenzen
                            bis zu kommerziellen Komplexen. Unsere
                            Vielseitigkeit spiegelt sich in der Fähigkeit
                            wieder, die spezifischen Anforderungen verschiedener
                            Bauwerksarten zu verstehen und zu erfüllen.
                        </Paragraph>
                        <Link
                            href={"/kontakt"}
                            className={buttonVariants({ variant: 'outline' })}
                        >
                            Jetzt Kontakt aufnehmen
                        </Link>
                    </div>
                </div>
            </Container>
        </Section>
    );
}

export default Versatile;
