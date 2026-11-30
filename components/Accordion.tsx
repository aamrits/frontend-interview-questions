"use client";

import type { RefObject } from "react";
import AnswerContent from "./AnswerContent";
import { prefetchAnswer } from "@/lib/answerCache";

import {
    Accordion as ShadcnAccordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

interface Item {
    id: string;
    question: string;
    src: string;
}

interface Props {
    items: Item[];
    openItem: string;
    onOpenChange: (value: string) => void;
    scrollContainerRef?: RefObject<HTMLDivElement | null>;
}

export default function Accordion({
    items,
    openItem,
    onOpenChange,
    scrollContainerRef,
}: Props) {
    return (
        <ShadcnAccordion
            ref={scrollContainerRef}
            type="single"
            collapsible
            value={openItem}
            onValueChange={onOpenChange}
            className="w-full border rounded-md h-[65vh] overflow-y-auto"
        >
            {items.map((item, index) => (
                <AccordionItem
                    key={`${item.id}-${index}`}
                    value={item.id}
                    id={item.id}
                    className="border-b px-4 last:border-b-0 mb-2"
                >
                    <AccordionTrigger
                        className="text-lg"
                        onPointerEnter={() => prefetchAnswer(item.src)}
                        onTouchStart={() => prefetchAnswer(item.src)}
                        onFocus={() => prefetchAnswer(item.src)}
                    >
                        {item.question}
                    </AccordionTrigger>

                    <AccordionContent>
                        <AnswerContent src={item.src} />
                    </AccordionContent>
                </AccordionItem>
            ))}
        </ShadcnAccordion>
    );
}
