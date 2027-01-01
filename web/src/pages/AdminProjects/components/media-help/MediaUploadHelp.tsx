import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover.tsx";
import { WebpTutorialDialog } from "@/pages/AdminProjects/components/media-help/WebpTutorialDialog.tsx";
import { LuCircleHelp } from "react-icons/lu";
import { Button } from "@/components/ui/button.tsx";

export function MediaUploadHelp() {
    const [popoverOpen, setPopoverOpen] = useState(false);
    const [tutorialOpen, setTutorialOpen] = useState(false);

    function openTutorial() {
        setPopoverOpen(false);
        setTutorialOpen(true);
    }

    return (
        <>
            <Popover open={popoverOpen} onOpenChange={setPopoverOpen}>
                <PopoverTrigger
                    render={
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            aria-label="Show accepted media formats"
                            className="size-8 rounded-full text-brand-700 hover:bg-brand-100 dark:text-brand-300 dark:hover:bg-brand-700"
                        />
                    }
                >
                    <LuCircleHelp aria-hidden="true" />
                </PopoverTrigger>

                <PopoverContent
                    align="end"
                    side="bottom"
                    className="w-72 rounded-2xl border-brand-200 bg-white p-4 dark:border-brand-700 dark:bg-brand-900"
                >
                    <h4 className="font-semibold text-brand-900 dark:text-white">
                        Accepted files
                    </h4>

                    <ul className="mt-3 space-y-2 text-sm text-brand-800 dark:text-paper/80">
                        <li>Images: WebP, up to 5 MB</li>
                        <li>Videos: MP4, up to 100 MB</li>
                    </ul>

                    <Button
                        type="button"
                        variant="outline"
                        className="mt-4 w-full"
                        onClick={openTutorial}
                    >
                        How to convert an image
                    </Button>
                </PopoverContent>
            </Popover>

            <WebpTutorialDialog
                open={tutorialOpen}
                onOpenChange={setTutorialOpen}
            />
        </>
    );
}
