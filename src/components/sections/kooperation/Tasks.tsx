import { Button, buttonVariants } from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import Image from 'next/image';
import Link from 'next/link';

function Tasks() {
    return (
        <Section>
            <Container>
                <div className="flex flex-col lg:grid lg:grid-cols-2 items-center justify-center gap-lg">
                    <div className="flex flex-col items-start justify-center gap-lg">
                        <Heading>
                            Übernahme der Bauleitung und sämtlicher Tätigkeiten
                        </Heading>
                        <Paragraph>
                            Unsere langjährige Erfahrung und etablierte
                            Kooperationen erlauben es uns, nicht nur die
                            eigentliche Bauleitung zu übernehmen, sondern auch
                            sämtliche damit verbundenen Tätigkeiten. Von der
                            Materialbeschaffung bis zur Kostenkontrolle setzen
                            wir auf einen ganzheitlichen Ansatz, um
                            sicherzustellen, dass Ihr Bauprojekt reibungslos
                            verläuft.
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

export default Tasks;
