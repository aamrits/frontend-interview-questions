"use client";

import { useEffect, useState } from "react";
import { getCachedAnswer, loadAnswer } from "@/lib/answerCache";

export default function AnswerContent({ src }: { src: string }) {
    const [html, setHtml] = useState<string | null>(() => getCachedAnswer(src));
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        if (html !== null) {
            return;
        }

        let cancelled = false;

        loadAnswer(src)
            .then((text) => {
                if (!cancelled) setHtml(text);
            })
            .catch(() => {
                if (!cancelled) setFailed(true);
            });

        return () => {
            cancelled = true;
        };
    }, [src, html]);

    if (html !== null) {
        return (
            <div
                className="prose prose-neutral dark:prose-invert prose-code:before:content-none prose-code:after:content-none max-w-none [&_:not(pre)>code]:rounded [&_:not(pre)>code]:bg-muted [&_:not(pre)>code]:px-1.5 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:text-sm [&_:not(pre)>code]:font-mono [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-black [&_pre]:p-4 [&_table]:block [&_table]:overflow-x-auto"
                dangerouslySetInnerHTML={{ __html: html }}
            />
        );
    }

    return (
        <p className="py-4 text-muted-foreground">
            {failed ? "Could not load this answer. Please try again." : "Loading..."}
        </p>
    );
}
