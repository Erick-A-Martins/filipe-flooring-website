import type { Project } from "@/data/projects";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import {
    Carousel,
    type CarouselApi,
    CarouselContent,
    CarouselItem, CarouselNext,
    CarouselPrevious
} from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

type ProjectDialogProps = {
    project: Project | null,
    open: boolean,
    onOpenChange: (open: boolean) => void,
};

export function ProjectDialog({ project, open, onOpenChange }: ProjectDialogProps) {
    const { t } = useTranslation();
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="gap-0 overflow-hidden border-0 p-0 sm:max-w-4xl dark:[&_[data-slot=dialog-close]]:bg-brand-900/90 dark:[&_[data-slot=dialog-close]]:text-wood dark:[&_[data-slot=dialog-close]]:hover:bg-brand-700 dark:[&_[data-slot=dialog-close]]:hover:text-white">
                <DialogTitle className="sr-only">{t("gallery.dialogTitle")}</DialogTitle>
                <DialogDescription className="sr-only">
                    {t("gallery.dialogDescription")}
                </DialogDescription>

                {project && <ProjectCarousel key={project.id} images={project.images} />}
            </DialogContent>
        </Dialog>
    );
}

function ProjectCarousel({ images }: { images: string[] }) {
    const { t } = useTranslation();
    const [api, setApi] = useState<CarouselApi>();
    const [current, setCurrent] = useState(0);
    const multiple = images.length > 1;

    useEffect(() => {
        if (!api) return;

        const update = () => setCurrent(api.selectedScrollSnap);
        update();
        api.on("select", update);

        return () => {
            api.off("select", update);
        }
    }, [api]);

    useEffect(() => {
        if (!api) return;

        const onKey = (e: KeyboardEvent) => {
            if (e.defaultPrevented) return;
            if (e.key === "ArrowLeft") api.scrollPrev();
            if (e.key === "ArrowRight") api.scrollNext();
        }
        window.addEventListener("keydown", onKey);

        return () => window.removeEventListener("keydown", onKey);
    }, [api]);

    return (
        <Carousel
            setApi={setApi}
            opts={{ loop: multiple, watchDrag: multiple }}
            aria-label={t("gallery.carouselLabel")}
            className="w-full"
        >
            <CarouselContent className="ml-0">
                {images.map((src, i) => (
                    <CarouselItem key={src} className="pl-0">
                        <div className="flex h-[60svh] items-center justify-center bg-black sm:h-[70svh] sm:max-h-[640px]">
                            <img
                                src={src}
                                alt={t("gallery.photoAlt", { current: i + 1, total: images.length })}
                                className="max-h-full max-w-full object-contain"
                            />
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>

            {multiple && (
                <>
                    <CarouselPrevious className="left-3 border-0 bg-white/85 text-brand-800 hover:bg-white hover:text-brand-700 dark:border dark:border-wood/50 dark:bg-brand-900/90 dark:text-wood dark:hover:bg-brand-700 dark:hover:text-white" />
                    <CarouselNext className="right-3 border-0 bg-white/85 text-brand-800 hover:bg-white hover:text-brand-700 dark:border dark:border-wood/50 dark:bg-brand-900/90 dark:text-wood dark:hover:bg-brand-700 dark:hover:text-white" />

                    <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5">
                        {images.map((_, i) => (
                            <button
                                key={i}
                                type="button"
                                aria-label={t("gallery.goToPhoto", { number: i + 1 })}
                                aria-current={i === current}
                                onClick={() => api?.scrollTo(i)}
                                className={cn(
                                    "h-2 rounded-full transition-all",
                                    i === current ? "w-5 bg-white" : "w-2 bg-white/50",
                                )}
                            />
                        ))}
                    </div>
                </>
            )}
        </Carousel>
    );
}
