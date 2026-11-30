const loaded = new Map<string, string>();
const pending = new Map<string, Promise<string>>();

export function getCachedAnswer(src: string): string | null {
    return loaded.get(src) ?? null;
}

export function loadAnswer(src: string): Promise<string> {
    const cached = loaded.get(src);

    if (cached !== undefined) {
        return Promise.resolve(cached);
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
    loadAnswer(src).catch(() => {});
}
