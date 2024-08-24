import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Heading from "@/components/ui/Heading";
import Paragraph from "@/components/ui/Paragraph";
import Section from "@/components/ui/Section";
import Skewed from "@/components/ui/divider/Skewed";
import Image from "next/image";

function Tasim() {
  return (
    <Section className="bg-gray-100">
      <Skewed variant={"up"} className="bg-white" />
      <Container>
        <div className="flex flex-col-reverse xl:grid xl:grid-cols-2 items-start justify-center gap-lg">
          <Card className="p-0">
            <div className="w-full h-1/2 bg-primary absolute bottom-0 rounded-md" />
            <Image
              src={"/images/tasim.png"}
              alt="tasim-Mehmeti"
              width={600}
              height={910}
              className="z-10"
            />
          </Card>
          <Card>
            <Heading>Tasim Mehmeti</Heading>
            <Paragraph>
              Mit über zwei Jahrzehnten Erfahrung im Bauwesen leite ich die
              Niti-Bau GmbH. Jedes Projekt betrachte ich mit der Präzision und
              Sorgfalt, die meine langjährige Expertise geprägt haben. Mein
              Fokus liegt darauf, Ihnen durch maßgeschneiderte Lösungen und
              höchste Qualitätsstandards ein verlässlicher Partner zu sein. Ihre
              Zufriedenheit steht dabei stets im Mittelpunkt unserer Arbeit.
            </Paragraph>
          </Card>
        </div>
      </Container>
    </Section>
  );
}

export default Tasim;
