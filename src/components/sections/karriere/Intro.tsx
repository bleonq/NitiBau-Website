import { Button, buttonVariants } from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import Paragraph from "@/components/ui/Paragraph";
import Section from "@/components/ui/Section";
import { Mail } from 'lucide-react';
import Image from "next/image";
import Link from "next/link";

function Intro() {
  return (
    <Section variant={"intro"}>
      <Container>
        <div className="flex flex-col items-start justify-center gap-lg">
          <Image
            width={64}
            height={64}
            src={"/careers-icon.svg"}
            alt="niti-bau-careers-icon"
          />
          <Heading>Karriere</Heading>
          <Paragraph>
            Niti Bau GmbH vereint Tradition und modernste Technologie in der
            Realisierung vielseitiger Bauprojekte. Als Familienunternehmen legen
            wir Wert auf ein harmonisches Arbeitsumfeld und fördern die
            berufliche Entwicklung unserer Mitarbeiter. Von Gewerbehallen über
            Wohnkomplexe bis hin zu Einfamilienhäusern setzen wir auf Innovation
            und höchste Qualitätsstandards. Werden Sie Teil unseres engagierten
            Teams und gestalten Sie mit uns die Zukunft des Bauwesens.
          </Paragraph>
          <Link href={"mailto:info@niti-bau.de"} className={buttonVariants()}>
            <Mail size={16} className='mr-2' /> Jetzt per Mail bewerben
          </Link>
        </div>
      </Container>
    </Section>
  );
}

export default Intro;
