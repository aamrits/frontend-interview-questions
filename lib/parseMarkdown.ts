import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkStringify from "remark-stringify";
import type { Heading, RootContent } from "mdast";

export interface QuestionAnswer {
    id: string;
    question: string;
    answer: string;
}

function headingText(heading: Heading, separator = ""): string {
    return heading.children
        .map((c) => ("value" in c ? c.value : ""))
        .join(separator);
}

const QUESTION_ID = /^q\d+$/i;

export async function parseMarkdownToQuestions(
    markdown: string
): Promise<QuestionAnswer[]> {
    const answersIndex = markdown.indexOf("## Answers");

    if (answersIndex === -1) {
        return [];
    }

    const answersSection = markdown.slice(answersIndex);

    const tree = unified()
        .use(remarkParse)
        .parse(answersSection);

    const result: QuestionAnswer[] = [];

    let currentId = "";
    let currentQuestion = "";
    let currentNodes: RootContent[] = [];

    const flush = () => {
        if (!currentId || !currentQuestion) {
            return;
        }

        const filteredNodes = currentNodes.filter(
            (node) => {
                if (node.type !== "html") {
                    return true;
                }

                const html = node.value.toLowerCase();

                return (
                    !html.includes("back to top") &&
                    !html.includes('href="#"')
                );
            }
        );

        const answer = unified()
            .use(remarkStringify)
            .stringify({
                type: "root",
                children: filteredNodes,
            });

        result.push({
            id: currentId,
            question: currentQuestion,
            answer,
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

        if (
            node.type === "heading" &&
            node.depth === 3
        ) {
            currentQuestion = headingText(node);

            continue;
        }

        currentNodes.push(node);
    }

    flush();

    return result;
}
