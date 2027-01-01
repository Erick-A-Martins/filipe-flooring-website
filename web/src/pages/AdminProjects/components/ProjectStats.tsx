import type { Project } from "@/types/project.ts";

type ProjectStatsProps = {
    projects: Project[];
};

export function ProjectStats({ projects }: ProjectStatsProps) {
    const publishedCount = projects.filter(
        (project) => project.status === "published",
    ).length;

    const photoCount = projects.reduce(
        (total, project) =>
            total + project.media.filter((media) => media.type === "image").length,
        0,
    );

    const videoCount = projects.reduce(
        (total, project) =>
            total + project.media.filter((media) => media.type === "video").length,
        0,
    );

    const stats = [
        { label: "Published project", value: publishedCount, detail: "Visible to visitors" },
        { label: "Photos", value: photoCount, detail: "Across all projects" },
        { label: "Videos", value: videoCount, detail: "Across all projects" },
    ];

    return (
        <section
            aria-label="Project statistics"
            className="grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
            {stats.map((stat) => (
                <article
                    key={stat.label}
                    className="rounded-2xl border border-brand-200 bg-white p-4
                        dark:border-brand-700 dark:bg-brand-800"
                >
                    <p className="text-sm text-brand-700 dark:text-brand-400/70">
                        {stat.label}
                    </p>
                    <p className="mt-1 text-2xl font-bold text-brand-900 dark:text-white">
                        {stat.value}
                    </p>
                    <p className="mt-1 text-xs text-brand-700/70 dark:text-brand-400/70">
                        {stat.detail}
                    </p>
                </article>
            ))}
        </section>
    );
}
