import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';

export default function Page() {
    return (
        <Section>
            <Container>
                <Heading className="mt-8 mb-4 text-2xl font-bold">Impressum</Heading>
                <Paragraph className="mb-2">Niti-Bau GmbH</Paragraph>
                <Paragraph className="mb-2">Spellerstr. 65</Paragraph>
                <Paragraph className="mb-2">33758 Schloß Holte-Stukenbrock</Paragraph>

                <Paragraph className="mt-4 mb-2">Handelsregister: HRB 40309</Paragraph>
                <Paragraph className="mb-2">Registergericht: Bielefeld</Paragraph>

                <Paragraph className="mt-4 mb-2">Vertreten durch:</Paragraph>
                <Paragraph className="mb-2">Tasim Mehmeti</Paragraph>

                <Heading className="mt-8 mb-4 text-2xl font-bold">Kontakt</Heading>
                <Paragraph className="mb-2">Telefon: 01774726404</Paragraph>
                <Paragraph className="mb-2">E-Mail: info@niti-bau.de</Paragraph>

                <Heading className="mt-8 mb-4 text-2xl font-bold">Umsatzsteuer-ID</Heading>
                <Paragraph className="mb-2">Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:</Paragraph>
                <Paragraph className="mb-2">DE 276514050</Paragraph>

                <Heading className="mt-8 mb-4 text-2xl font-bold">Aufsichtsbehörde</Heading>
                <Paragraph className="mb-2">Handwerkskammer Ostwestfalen-Lippe zu Bielefeld</Paragraph>
                <Paragraph className="mb-2">Campus Handwerk 1, 33613 Bielefeld</Paragraph>
                <Paragraph className="mb-2"><a href="https://www.handwerk-owl.de/" className="text-blue-500">https://www.handwerk-owl.de/</a></Paragraph>

                <Heading className="mt-8 mb-4 text-2xl font-bold">Redaktionell verantwortlich</Heading>
                <Paragraph className="mb-2">Leonidt Mehmeti</Paragraph>

                <Heading className="mt-8 mb-4 text-2xl font-bold">EU-Streitschlichtung</Heading>
                <Paragraph className="mb-2">Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: <a href="https://ec.europa.eu/consumers/odr/" className="text-blue-500">https://ec.europa.eu/consumers/odr/</a>.</Paragraph>
                <Paragraph className="mb-2">Unsere E-Mail-Adresse finden Sie oben im Impressum.</Paragraph>

                <Heading className="mt-8 mb-4 text-2xl font-bold">Verbraucher­streit­beilegung/Universal­schlichtungs­stelle</Heading>
                <Paragraph className="mb-2">Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</Paragraph>

            </Container>
        </Section>
    );
}
