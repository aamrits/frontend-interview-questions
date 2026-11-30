import fs from "fs/promises";
import path from "path";
import { parseMarkdownToQuestions, type QuestionAnswer } from "@/lib/parseMarkdown";

const cache = new Map<string, Promise<QuestionAnswer[]>>();

export function getQuestions(document: string): Promise<QuestionAnswer[]> {
    let questions = cache.get(document);

    if (!questions) {
        questions = fs
            .readFile(path.join(process.cwd(), "content", `${document}.md`), "utf8")
            .then(parseMarkdownToQuestions);
        cache.set(document, questions);
    }

    return questions;
}
