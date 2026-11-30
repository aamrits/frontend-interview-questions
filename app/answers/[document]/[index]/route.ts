import { getQuestions } from "@/lib/questions";
import { technologies } from "@/lib/navigation";

export const dynamic = "force-static";
export const dynamicParams = false;

interface Context {
    params: Promise<{ document: string; index: string }>;
}

export async function generateStaticParams() {
    const params = await Promise.all(
        technologies.map(async ({ slug }) => {
            const questions = await getQuestions(slug);

            return questions.map((_, index) => ({
                document: slug,
                index: String(index),
            }));
        })
    );

    return params.flat();
}

export async function GET(_request: Request, { params }: Context) {
    const { document, index } = await params;
    const question = (await getQuestions(document))[Number(index)];

    if (!question) {
        return new Response("Not found", { status: 404 });
    }

    return new Response(question.answerHtml, {
        headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=31536000, immutable",
        },
    });
}
