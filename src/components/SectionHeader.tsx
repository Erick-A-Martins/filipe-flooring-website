type SectionHeaderProps = {
    title: string,
    description?: string,
    className?: string,
}

export function SectionHeader({ title, description, className = "" }: SectionHeaderProps) {
    return (
        <header className={className}>
            <h2 id="lvp-colors-title" className="text-3xl font-semibold text-brand-800 lg:text-4xl">
                {title}
            </h2>

            <p className="text-muted-foreground lg:text-lg">
                {description}
            </p>

            <div className="mt-2 flex items-center justify-center gap-2">
                <span className="flex bg-brand-500 w-[30px] h-[3px] rounded-full"></span>
                <span className="flex bg-wood w-[15px] h-[3px] rounded-full"></span>
            </div>
        </header>
    );
}
