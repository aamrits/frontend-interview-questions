import { getQuestions } from "@/lib/questions";
import { technologies } from "@/lib/navigation";

export const dynamic = "force-static";
export const dynamicParams = false;

interface Context {
    params: Promise<{ document: string }>;
}

export function generateStaticParams() {
    return technologies.map(({ slug }) => ({ document: slug }));
}

export async function GET(_request: Request, { params }: Context) {
    const { document } = await params;

    if (!technologies.some((item) => item.slug === document)) {
        return new Response("Not found", { status: 404 });
    }

    const questions = await getQuestions(document);
    const htmlAnswers = questions.map((q) => q.answerHtml);

    return new Response(JSON.stringify(htmlAnswers), {
        headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "public, max-age=31536000, immutable",
        },
    });
}
