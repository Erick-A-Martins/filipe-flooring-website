import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog.tsx";
import { Button } from "@/components/ui/button.tsx";
import { squooshTutorial } from "@/assets/images";

type WebpTutorialDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

const steps = [
    "Open squoosh.app and choose the image you want to convert.",
    "In the output settings, select WebP.",
    "Set Effort to 6 and Quality to 78.",
    "If the image is very large, enable Resize and adjust its dimensions while checking the preview.",
    "Download the result, then upload the .webp file here.",
];

export function WebpTutorialDialog({ open, onOpenChange }: WebpTutorialDialogProps) {
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90dvh] w-[calc(100vw-2rem)] max-w-5xl gap-0 overflow-y-auto rounded-3xl bg-paper shadow shadow-xl p-0 dark:bg-brand-900">
                <div className="p-5 sm:p-7 lg:p-8">
                    <DialogHeader>
                        <DialogTitle className="text-xl sm:text-2xl">Convert an image to WebP</DialogTitle>
                        <DialogDescription className="max-w-2xl text-sm leading-relaxed">
                            Follow these steps in Squoosh, then upload the converted image to your project.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
                        <ol className="space-y-4">
                            {steps.map((step, index) => (
                                <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-brand-800 dark:text-paper/85">
                                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-100 text-xs font-semibold text-brand-800 dark:bg-brand-700 dark:text-brand-100">
                                        {index + 1}
                                    </span>
                                    <span className="pt-1">{step}</span>
                                </li>
                            ))}
                        </ol>

                        <figure className="min-w-0 space-y-2">
                            <img
                                src={squooshTutorial}
                                alt="Squoosh WebP settings with Effort set to 6 and Quality set to 78"
                                className="max-h-[50vh] w-full rounded-2xl border border-brand-200 bg-brand-100/40 object-contain dark:border-brand-700 dark:bg-brand-800"
                            />
                            <figcaption className="text-xs leading-relaxed text-muted-foreground">
                                Example WebP settings. Check the preview after resizing to make sure the image still looks clear.
                            </figcaption>
                        </figure>
                    </div>
                </div>

                <DialogFooter className="flex-col-reverse gap-2 border-t border-brand-200 bg-paper/70 p-4 dark:border-brand-700 dark:bg-brand-800/70 sm:flex-row sm:justify-end sm:p-5">
                    <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                        Close
                    </Button>
                    <Button
                        nativeButton={false}
                        render={<a href="https://squoosh.app/" target="_blank" rel="noreferrer" />}
                    >
                        Open Squoosh
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
