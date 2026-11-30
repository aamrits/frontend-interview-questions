const loaded = new Map<string, string>();
const pending = new Map<string, Promise<string>>();
const pendingDocuments = new Map<string, Promise<void>>();
const loadedDocuments = new Set<string>();

function getDocumentFromSrc(src: string): string | null {
    const match = /^\/answers\/([^/]+)\/\d+$/.exec(src);
    return match ? match[1] : null;
}

export function getCachedAnswer(src: string): string | null {
    return loaded.get(src) ?? null;
}

export function loadDocumentAnswers(document: string): Promise<void> {
    if (loadedDocuments.has(document)) {
        return Promise.resolve();
    }

    let request = pendingDocuments.get(document);

    if (!request) {
        request = fetch(`/answers/${document}`)
            .then((res) => {
                if (!res.ok) throw new Error(String(res.status));
                return res.json() as Promise<string[]>;
            })
            .then((answers) => {
                answers.forEach((html, index) => {
                    loaded.set(`/answers/${document}/${index}`, html);
                });
                loadedDocuments.add(document);
            })
            .finally(() => {
                pendingDocuments.delete(document);
            });
        pendingDocuments.set(document, request);
    }

    return request;
}

export function prefetchDocumentAnswers(document: string): void {
    loadDocumentAnswers(document).catch(() => {});
}

export async function loadAnswer(src: string): Promise<string> {
    const cached = loaded.get(src);

    if (cached !== undefined) {
        return cached;
    }

    const doc = getDocumentFromSrc(src);
    const docRequest = doc ? pendingDocuments.get(doc) : undefined;
    if (docRequest) {
        try {
            await docRequest;
            const fromBundle = loaded.get(src);
            if (fromBundle !== undefined) {
                return fromBundle;
            }
        } catch {
            // Fall through to individual fetch if bundle prefetch failed
        }
    }

    let request = pending.get(src);

    if (!request) {
        request = fetch(src)
            .then((res) => {
                if (!res.ok) throw new Error(String(res.status));
                return res.text();
            })
            .then((html) => {
                loaded.set(src, html);
                return html;
            })
            .finally(() => {
                pending.delete(src);
            });
        pending.set(src, request);
    }

    return request;
}

export function prefetchAnswer(src: string): void {
    const doc = getDocumentFromSrc(src);
    if (doc && (loadedDocuments.has(doc) || pendingDocuments.has(doc))) {
        return;
    }
    loadAnswer(src).catch(() => {});
}
