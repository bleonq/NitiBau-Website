import { buttonVariants } from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import Paragraph from "@/components/ui/Paragraph";
import Section from "@/components/ui/Section";
import Link from "next/link";

function Intro() {
  return (
    <Section variant={"intro"}>
      <Container>
        <div className="flex flex-col items-start justify-center gap-lg">
          <Heading>Unser Leitbild</Heading>
          <Paragraph>
            Bei uns steht der Kunde im Mittelpunkt – Ihr Projekt ist unsere
            Leidenschaft. Ganz gleich, ob wir ein gemütliches Einfamilienhaus
            oder einen weitläufigen Industriebau realisieren, wir wissen um die
            Bedeutung und die Investition, die hinter jedem Bauvorhaben steckt.
            Unsere Arbeiten sind buchstäblich das Fundament zukünftiger
            Lebensräume. Wir sind uns der Verantwortung bewusst, die mit jedem
            Bauprojekt einhergeht. Deshalb legen wir größten Wert auf eine
            umfassende und individuelle Kundenbetreuung. Von der ersten Planung
            bis zur finalen Umsetzung sind wir Ihr verlässlicher Partner, der
            stets transparent, offen und auf Ihre Bedürfnisse abgestimmt
            arbeitet. Unsere Verpflichtung ist es, Ihr Bauvorhaben mit derselben
            Sorgfalt und Hingabe zu realisieren, als wäre es unser eigenes.
            Dabei garantieren wir nicht nur eine akkurate und zügige
            Arbeitsweise, sondern auch höchste Qualitätsstandards und
            termingerechte Fertigstellung. Ihr Vertrauen ist unser Ansporn –
            lassen Sie uns gemeinsam Ihre Vision verwirklichen.
          </Paragraph>
          <Link href={"/kontakt"} className={buttonVariants()}>
            Jetzt Kontakt aufnehmen
          </Link>
        </div>
      </Container>
    </Section>
  );
}

export default Intro;
