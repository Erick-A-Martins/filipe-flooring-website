import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "@/components/ui/dialog.tsx";
import * as React from "react";
import { Label } from "@/components/ui/label.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Button } from "@/components/ui/button.tsx";

type CreateProjectDialogProps = {
    open: boolean;
    creating: boolean;
    onOpenChange: (open: boolean) => void;
    onCreate: (title: string) => Promise<void>;
};

export function CreateProjectDialog({ open, creating, onOpenChange, onCreate }: CreateProjectDialogProps) {
    const [title, setTitle] = useState("");
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        const trimmedTitle = title.trim();
        if (!trimmedTitle) return;

        setError(null);

        try {
            await onCreate(trimmedTitle);
            setTitle("");
        } catch {
            setError("Couldn't create the project. Please try again");
        }
    }

    function handleOpenChange(nextOpen: boolean) {
        if (creating) return;

        if (!nextOpen) {
            setTitle("");
            setError(null);
        }

        onOpenChange(nextOpen);
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="max-w-md rounded-3xl bg-white dark:bg-brand-800 sm:max-w-md">
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                        <DialogTitle className="text-xl font-bold text-brand-900 dark:text-white">
                            New Project
                        </DialogTitle>

                        <DialogDescription>
                            Add a name for this project. You can add photos and videos next.
                        </DialogDescription>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="new-project-title">Project name</Label>

                        <Input
                            id="new-project-title"
                            name="title"
                            value={title}
                            onChange={(event) => setTitle(event.target.value)}
                            maxLength={100}
                            autoFocus
                            className="h-11 rounded-xl"
                        />
                    </div>

                    {error && (
                        <p role="alert" className="text-sm text-red-700 dark:text-red-300">
                            {error}
                        </p>
                    )}

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            disabled={creating}
                            onClick={() => handleOpenChange(false)}
                        >
                            Cancel
                        </Button>

                        <Button type="submit" disabled={creating || !title.trim()}>
                            {creating ? "Creating..." : "Create project"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
