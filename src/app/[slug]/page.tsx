import Intro from '@/components/sections/blog/Intro';
import MainContent from '@/components/sections/blog/MainContent';
import { BLOGS_DATA } from '@/data/collections/blogs';

export async function generateStaticParams() {
    return BLOGS_DATA.map((i) => ({
        slug: i.param,
    }));
}

export default function Page({ params }: { params: { slug: string } }) {
    const data = BLOGS_DATA.find((item) => item.param === params.slug);
    if (!data) {
        return (
            <div className="w-screen h-screen flex items-center justify-center">
                <h1 className="text-base text-slate-300 italic">
                    Seite nicht gefunden
                </h1>
            </div>
        );
    }
    return (
        <div>
            <Intro data={data} />
            <MainContent data={data} />
        </div>
    );
}
