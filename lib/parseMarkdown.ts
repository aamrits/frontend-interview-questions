import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeStringify from "rehype-stringify";
import type { Heading, RootContent } from "mdast";

export interface QuestionAnswer {
    id: string;
    question: string;
    answerHtml: string;
}

const parseProcessor = unified().use(remarkParse).use(remarkGfm);
const htmlProcessor = unified().use(remarkRehype).use(rehypeStringify);

function headingText(heading: Heading, separator = ""): string {
    return heading.children
        .map((c) => ("value" in c ? c.value : ""))
        .join(separator);
}

const QUESTION_ID = /^q[a-z]*\d+$/i;

export async function parseMarkdownToQuestions(
    markdown: string
): Promise<QuestionAnswer[]> {
    const answersMatch = /^#{1,2}\s+Answers\b/m.exec(markdown);

    if (!answersMatch) {
        return [];
    }

    const answersSection = markdown.slice(answersMatch.index);
    const tree = parseProcessor.parse(answersSection);

    const result: QuestionAnswer[] = [];

    let currentId = "";
    let currentQuestion = "";
    let currentNodes: RootContent[] = [];

    const flush = () => {
        if (!currentId || !currentQuestion) {
            return;
        }

        const filteredNodes = currentNodes.filter((node) => {
            if (node.type !== "html") {
                return true;
            }

            const html = node.value.toLowerCase();

            return (
                !html.includes("back to top") &&
                !html.includes('href="#"')
            );
        });

        const hast = htmlProcessor.runSync({
            type: "root",
            children: filteredNodes,
        });
        const answerHtml = String(htmlProcessor.stringify(hast));

        result.push({
            id: currentId,
            question: currentQuestion,
            answerHtml,
        });
    };

    let insideQuestion = false;

    for (const node of tree.children) {
        if (
            node.type === "heading" &&
            node.depth === 4 &&
            QUESTION_ID.test(headingText(node).trim())
        ) {
            flush();

            insideQuestion = true;
            currentNodes = [];
            currentId = headingText(node).toLowerCase();
            currentQuestion = "";

            continue;
        }

        if (!insideQuestion) {
            continue;
        }

        if (node.type === "heading" && node.depth === 3) {
            currentQuestion = headingText(node);
            continue;
        }

        currentNodes.push(node);
    }

    flush();

    return result;
}
