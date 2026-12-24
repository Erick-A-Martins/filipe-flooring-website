import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from "@/components/ui/dialog";
import { useState } from "react";
import type { SubmitEvent } from "react";
import { submitReview } from "@/api/reviews";
import { Button } from "@/components/ui/button";
import { BiCheckCircle } from "react-icons/bi";
import { z } from "zod";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { TbLoader2 } from "react-icons/tb";
import { StarPicker } from "@/pages/Reviews/components/StarPicker";
import { useTranslation } from "react-i18next";

const NAME_MIN = 2;
const NAME_MAX = 60;
const TEXT_MIN = 10;
const TEXT_MAX = 1000;

type Field = "name" | "rating" | "text";
type Errors = Partial<Record<Field | "form", string>>;

type ReviewFormProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function ReviewForm({ open, onOpenChange }: ReviewFormProps) {
    const { t } = useTranslation();
    const [name, setName] = useState("");
    const [rating, setRating] = useState(0);
    const [text, setText] = useState("");
    const [errors, setErrors] = useState<Errors>({});
    const [submitting, setSubmitting] = useState(false);
    const [done, setDone] = useState(false);
    const reviewSchema = z.object({
        name: z.string().trim().min(NAME_MIN, t("reviews.validationName")).max(NAME_MAX, t("reviews.validationNameMax", { count: NAME_MAX })),
        rating: z.number().int().min(1, t("reviews.validationRating")).max(5, t("reviews.validationRating")),
        text: z.string().trim().min(TEXT_MIN, t("reviews.validationText", { count: TEXT_MIN })).max(TEXT_MAX, t("reviews.validationTextMax", { count: TEXT_MAX })),
    });

    function reset() {
        setName("");
        setRating(0);
        setText("");
        setErrors({});
        setDone(false);
    }

    function handleOpenChange(next: boolean) {
        if (!next && submitting) return;
        onOpenChange(next);
        if (!next) setTimeout(reset, 200);
    }

    function clearError(field: Field) {
        setErrors((prev) =>
            ({ ...prev, [field]:undefined, form: undefined })
        );
    }

    async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        const result = reviewSchema.safeParse({ name, rating, text });

        if (!result.success) {
            const f = z.flattenError(result.error).fieldErrors;
            setErrors({ name: f.name?.[0], rating: f.rating?.[0], text: f.text?.[0] });
            return;
        }

        setSubmitting(true);

        try {
            await submitReview({ name: name.trim(), rating, text: text.trim() });
            setDone(true);
        } catch {
            setErrors({ form: t("reviews.submitFailed") });
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className="w-[calc(100vw-2rem)] min-w-0 max-w-lg dark:[&_[data-slot=dialog-close]]:bg-brand-900/90 dark:[&_[data-slot=dialog-close]]:text-wood dark:[&_[data-slot=dialog-close]]:hover:bg-brand-700 dark:[&_[data-slot=dialog-close]]:hover:text-white">
                {done ? (
                    <div className="flex flex-col items-center gap-4 py-4 text-center">
                        <span className="grid size-14 place-items-center rounded-full bg-[#E6F6D3] text-[#0A5E20] dark:bg-brand-500/20 dark:text-wood">
                            <BiCheckCircle className="size-8" aria-hidden />
                        </span>

                        <DialogHeader className="items-center text-center sm:text-center">
                            <DialogTitle className="text-2xl text-[#0A3D17] dark:text-wood">{t("reviews.thankYou")}</DialogTitle>
                            <DialogDescription className="text-base">
                                {t("reviews.submitted")}
                            </DialogDescription>
                        </DialogHeader>

                        <Button
                            onClick={() => handleOpenChange(false)}
                            className="bg-[#0A5E20] hover:bg-[#0A4D1C] dark:bg-brand-500 dark:text-brand-900 dark:hover:bg-brand-400"
                        >
                            {t("reviews.close")}
                        </Button>
                    </div>
                ) : (
                    <>
                        <DialogHeader>
                            <DialogTitle className="text-2xl text-[#0A3D17] dark:text-wood">
                                {t("reviews.shareTitle")}
                            </DialogTitle>
                            <DialogDescription>
                                {t("reviews.shareDescription")}
                            </DialogDescription>
                        </DialogHeader>

                        <form onSubmit={handleSubmit} noValidate className="min-w-0 space-y-5">
                            {/*nome*/}
                            <div className="min-w-0 space-y-2">
                                <Label htmlFor="review-name">{t("reviews.name")}</Label>
                                <Input
                                    id="review-name"
                                    value={name}
                                    maxLength={NAME_MAX}
                                    placeholder={t("reviews.namePlaceholder")}
                                    autoComplete="name"
                                    aria-invalid={!!errors.name}
                                    aria-describedby={errors.name ? "review-name-error" : undefined}
                                    onChange={(e) => {
                                        setName(e.target.value);
                                        clearError("name");
                                    }}
                                    className="block w-full min-w-0 max-w-full"
                                />
                                {errors.name && (
                                    <p id="review-name-error" role="alert" className="text-sm text-destructive">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/*estrelas*/}
                            <div className="min-w-0 space-y-2">
                                <Label id="review-rating-label">{t("reviews.rating")}</Label>
                                <StarPicker
                                    value={rating}
                                    labelledBy="review-rating-label"
                                    onChange={(n) => {
                                        setRating(n);
                                        clearError("rating");
                                    }}
                                />
                                {errors.rating && (
                                    <p role="alert" className="text-sm text-destructive">
                                        {errors.rating}
                                    </p>
                                )}
                            </div>

                            {/*comentario*/}
                            <div className="min-w-0 space-y-2">
                                <Label htmlFor="review-text">{t("reviews.comment")}</Label>
                                <Textarea
                                    id="review-text"
                                    value={text}
                                    maxLength={TEXT_MAX}
                                    rows={5}
                                    placeholder={t("reviews.commentPlaceholder")}
                                    aria-invalid={!!errors.text}
                                    aria-describedby={errors.text ? "review-text-error" : undefined}
                                    onChange={(e) => {
                                        setText(e.target.value);
                                        clearError("text");
                                    }}
                                    className="block w-full min-w-0 max-w-full resize-y"
                                />

                                <div className="flex items-start justify-between gap-4">
                                    {errors.text ? (
                                        <p id="review-text-error" role="alert" className="text-sm text-destructive">
                                            {errors.text}
                                        </p>
                                    ) : (
                                        <span />
                                    )}
                                    <span className="text-xs text-gray-muted-200 dark:text-paper/60 tabular-nums">
                                        {text.length}/{TEXT_MAX}
                                    </span>
                                </div>
                            </div>

                            {errors.form && (
                                <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
                                    {errors.form}
                                </p>
                            )}

                            <DialogFooter className="gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    disabled={submitting}
                                    onClick={() => handleOpenChange(false)}
                                >
                                    {t("reviews.cancel")}
                                </Button>

                                <Button
                                    type="submit"
                                    disabled={submitting}
                                    className="bg-[#0A5E20] hover:bg-[#0A4D1C] dark:bg-brand-500 dark:text-brand-900 dark:hover:bg-brand-400"
                                >
                                    {submitting && <TbLoader2 className="animate-spin" aria-hidden />}
                                    {t("reviews.submit")}
                                </Button>
                            </DialogFooter>
                        </form>
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
