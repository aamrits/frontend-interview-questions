"use client";

import { useState, useEffect, useRef } from "react";

import Accordion from "./Accordion";
import QuestionNavigation from "./QuestionNavigation";
import { prefetchDocumentAnswers } from "@/lib/answerCache";

interface Props {
    document: string;
    questions: Array<{
        id: string;
        question: string;
        src: string;
    }>;
}

export default function QuestionViewer({
    document: docSlug,
    questions,
}: Props) {
    const [openItem, setOpenItem] = useState<string>("");
    const [scrollTarget, setScrollTarget] = useState<{ id: string; seq: number } | null>(null);
    const accordionRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        prefetchDocumentAnswers(docSlug);
    }, [docSlug]);

    useEffect(() => {
        if (!scrollTarget) return;

        // Wait for Radix Accordion collapse/expand animation to settle so offset is exact.
        const timeoutId = setTimeout(() => {
            const container = accordionRef.current;
            const el = window.document.getElementById(scrollTarget.id);
            if (!container || !el) return;

            const containerRect = container.getBoundingClientRect();
            const elRect = el.getBoundingClientRect();
            const targetTop = container.scrollTop + (elRect.top - containerRect.top);

            container.scrollTo({
                top: Math.max(0, targetTop),
                behavior: "smooth",
            });
        }, 220);

        return () => clearTimeout(timeoutId);
    }, [scrollTarget]);

    const handleSelect = (id: string) => {
        setOpenItem(id);
        if (id) {
            setScrollTarget((prev) => ({ id, seq: (prev?.seq ?? 0) + 1 }));
        }
    };

    return (
        <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
            <div className="hidden lg:block">
                <QuestionNavigation
                    questions={questions}
                    onSelect={handleSelect}
                />
            </div>

            <Accordion
                items={questions}
                openItem={openItem}
                onOpenChange={handleSelect}
                scrollContainerRef={accordionRef}
            />
        </div>
    );
}
