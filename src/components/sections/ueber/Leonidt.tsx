import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import Paragraph from "@/components/ui/Paragraph";
import Section from "@/components/ui/Section";
import Skewed from "@/components/ui/divider/Skewed";
import Image from "next/image";

function Leonidt() {
  return (
    <Section className="bg-gray-50">
      <Skewed className="bg-gray-100" />
      <Container>
        <div className="flex flex-col xl:grid xl:grid-cols-2 items-start justify-center gap-lg">
          <Card>
            <Heading>Leonidt Mehmeti</Heading>
            <Paragraph>
              Als Betriebsleiter in unserer familiär geführten Firma unterstütze
              ich maßgeblich das Tagesgeschäft. Gemeinsam mit meinem Vater ist
              es meine Aufgabe sicherzustellen, dass jedes Bauvorhaben unseren
              hohen Qualitätsstandards und den Erwartungen unserer Kunden
              gerecht wird. Meine technische Expertise und mein Interesse an
              innovativen Bauweisen prägen dabei unsere Projekte und tragen zur
              langjährigen Tradition und den familiären Werten unseres
              Unternehmens bei.
            </Paragraph>
          </Card>
          <Card className="p-0">
            <div className="w-full h-1/2 bg-primary absolute bottom-0 rounded-md" />
            <Image
              src={"/images/leonidt.png"}
              alt="leonidt-Mehmeti"
              width={600}
              height={910}
              className="z-10"
            />
          </Card>
        </div>
      </Container>
    </Section>
  );
}

export default Leonidt;
