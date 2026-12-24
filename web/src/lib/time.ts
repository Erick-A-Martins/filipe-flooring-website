const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

export function timeAgo(iso: string) {
    const seconds = (new Date(iso).getTime() - Date.now()) / 1000;

    const units: [Intl.RelativeTimeFormatUnit, number][] = [
        ["day", 86_400],
        ["hour", 3_600],
        ["minute", 60],
    ];

    if (Math.abs(seconds) > 7 * 86_400) {
        return new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });
    }

    for (const [unit, size] of units) {
        if (Math.abs(seconds) >= size) return rtf.format(Math.round(seconds / size), unit);
    }

    return "just now";
}

export function expiresIn(epochSeconds: number) {
    const days = Math.ceil((epochSeconds * 1000 - Date.now()) / 86_400_000);
    return days <= 1 ? "Deleted automatically within a day" : `Deleted automatically in ${days} days`;
}
