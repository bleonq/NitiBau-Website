import Card from '@/components/ui/Card';
import Container from '@/components/ui/Container';
import Heading from '@/components/ui/Heading';
import Paragraph from '@/components/ui/Paragraph';
import Section from '@/components/ui/Section';
import { FREE_JOBS_DATA } from '@/data/jobs';

function FreeJobs() {
    return (
        <Section>
            <Container>
                <div className="flex flex-col items-start gap-lg">
                    <Heading>Unsere Stellenangebote</Heading>
                    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-lg w-full">
                        {FREE_JOBS_DATA.map((i, key) => (
                            <Card key={key} className="bg-zinc-200">
                                {i.icon}
                                <Heading size={'sm'}>{i.title}</Heading>
                                <Paragraph>{i.jobType}</Paragraph>
                            </Card>
                        ))}
                    </div>
                </div>
            </Container>
        </Section>
    );
}

export default FreeJobs;
