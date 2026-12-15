export type Project = {
    id: string,
    images: string[],
};

const files = import.meta.glob<string>("../assets/images/projects/*/*.{webp,jpg,jpeg,png}", {
    eager: true,
    query: "?url",
    import: "default",
});

const collator = new Intl.Collator("en", { numeric: true });

const grouped = new Map<string, { file: string; url: string }[]>();

for (const [path, url] of Object.entries(files)) {
    const parts = path.split("/");
    const id = parts[parts.length - 2];
    const file = parts[parts.length - 1];

    grouped.set(id, [...(grouped.get(id) ?? []), { file, url }]);
}

export const projects: Project[] = [...grouped.entries()]
    .sort(([a], [b]) => collator.compare(a, b))
    .map(([id, items]) => ({
        id,
        images: items.sort((x, y) => collator.compare(x.file, y.file)).map((item) => item.url),
    }));
