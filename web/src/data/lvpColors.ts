export type LvpTone = "light" | "warm" | "dark" | "gray";

export type LvpColor = {
    id: string,
    name: string,
    tone: LvpTone,
    image: string,
};

export const toneInfo: Record<LvpTone, { label: string, dot: string }> = {
    light: { label: "Light", dot: "#e8d2ac" },
    warm: { label: "Warm", dot: "#c98a3c" },
    dark: { label: "Dark", dot: "#5a4636" },
    gray: { label: "Gray", dot: "#a9a39a" },
};

const images = import.meta.glob<string>("../assets/images/colors/*.webp", {
    eager: true,
    query: "?url",
    import: "default",
});

type ColorSource = { name: string; tone: LvpTone; size?: string }

const sources: ColorSource[] = [
    { name: "Desert Evening", tone: "dark" },
    { name: "Daybreak", tone: "light" },
    { name: "Sunrise", tone: "warm" },
    { name: "Dusk", tone: "gray" },
    { name: "Twilight", tone: "gray" },
    { name: "Shadow", tone: "gray" },
    { name: "Gray Oak", tone: "gray" },
    { name: "Royal Brentwood", tone: "warm" },

    { name: "Sunwashed Pebble", tone: "light" },
    { name: "Golden Caramel", tone: "warm" },
    { name: "Tawny Lumber", tone: "gray" },
    { name: "Crystal Loft", tone: "gray" },
    { name: "Hickory Grain", tone: "dark" },
    { name: "Saddle Oak", tone: "warm" },
    { name: "Light Sandstone", tone: "light" },
    { name: "Rustic Firewood", tone: "dark" },

    { name: "Long Bay", tone: "gray" },
    { name: "Canyon Yozgat", tone: "gray" },
    { name: "Canyon Gran Canaria", tone: "gray" },
    { name: "Canyon Bryce", tone: "warm" },
    { name: "Canyon Moraine Lake", tone: "warm" },
    { name: "Canyon Amazon", tone: "dark" },
    { name: "Rich Mahogany", tone: "warm" },
    { name: "Refined Graphite", tone: "gray" },

    { name: "Espresso Beach", tone: "dark" },
    { name: "Saturn Beach", tone: "warm" },
    { name: "Classic Beach", tone: "warm" },
    { name: "Castle Beach", tone: "light" },
    { name: "Saddle Beach", tone: "warm" },
    { name: "Avery Beach", tone: "dark" },
    { name: "Rosland Oak", tone: "gray" },
    { name: "Scraped Oak", tone: "light" },

    { name: "Desert Oak", tone: "light" },
    { name: "Walnut Oak", tone: "dark" },
    { name: "Canyon Oak", tone: "warm" },
    { name: "Dominicano Oak", tone: "light" },
    { name: "Valley Oak", tone: "warm" },
    { name: "Cappacan", tone: "light" },
    { name: "Canyon Belgrad", tone: "gray" },
    { name: "Slate Oak", tone: "gray" },

    { name: "Golden Beach", tone: "light" },
    { name: "Danbury Beach", tone: "gray" },
    { name: "Nightfall", tone: "gray" },
];

const slugify = (name: string) =>
    name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const lvpColors: LvpColor[] = sources.map(({name, tone}) => {
    const id = slugify(name);
    const image = images[`../assets/images/colors/${id}.webp`];
    if (!image) console.warn(`Missing image for "${name}": expected ${id}.webp`);
    return { id, name, tone, image };
});
