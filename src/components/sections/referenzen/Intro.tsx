import { Button } from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import Paragraph from "@/components/ui/Paragraph";
import Section from "@/components/ui/Section";

function Intro() {
  return (
    <Section variant={"intro"} className="bg-primary">
      <Container>
        <div className="flex flex-col items-start justify-center gap-lg">
          <Heading className="text-white">Referenzen</Heading>
          <Paragraph className="text-white">
            Niti Bau GmbH steht für hochwertige Bauprojekte im Wohn- und
            Gewerbesegment. Wir setzen auf höchste Standards und streben stets
            nach Ihrer Zufriedenheit. Überzeugen Sie sich selbst.
          </Paragraph>
        </div>
      </Container>
    </Section>
  );
}

export default Intro;
