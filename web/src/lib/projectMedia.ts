const MB = 1024 * 1024;

export const MEDIA_RULES:Record<string, { label: string; maxBytes: number }> = {
    "image/webp": { label: "Photos", maxBytes: 5 * MB },
    "video/mp4": { label: "Videos", maxBytes: 100 * MB },
};

export const ACCEPTED_MEDIA = Object.keys(MEDIA_RULES).join(",");

export function validateMediaFile(file: File): string | null {
    const rule = MEDIA_RULES[file.type];

    if (!rule) {
        return `${file.name}: only WebP photos and MP4 videos are allowed.`;
    }

    if (file.size > rule.maxBytes) {
        const size = (file.size / MB).toFixed(1);

        return `${file.name} is ${size} MB. ${rule.label} can be up to ${rule.maxBytes / MB} MB.`;
    }

    return null;
}
