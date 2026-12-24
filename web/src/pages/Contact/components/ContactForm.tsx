import { useState } from "react";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { LuSend } from "react-icons/lu";
import { useTranslation } from "react-i18next";

const SERVICES = [
    { value: "LVP Installation", labelKey: "footer.lvpInstallation" },
    { value: "Hardwood Flooring", labelKey: "footer.hardwoodFlooring" },
    { value: "Laminate Flooring", labelKey: "footer.laminateFlooring" },
    { value: "Stair Installation", labelKey: "footer.stairInstallation" },
] as const;

type FormValues = {
    name: string;
    phone: string;
    email: string;
    services: string[];
    message: string;
};

const ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT;

export function ContactForm() {
    const { t } = useTranslation();
    const [sent, setSent] = useState(false);
    const [failed, setFailed] = useState(false);
    const schema = z.object({
        name: z.string().min(2, t("contact.validationName")),
        phone: z.string().min(10, t("contact.validationPhone")),
        email: z.email(t("contact.validationEmail")),
        services: z.array(z.string()),
        message: z.string().min(10, t("contact.validationMessage")),
    });

    const form = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: { name: "", phone: "", email: "", services: [], message: "" },
    });

    async function onSubmit(values: FormValues) {
        setFailed(false);
        try {
            const response = await fetch(ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({ ...values, services: values.services.join(", ") }),
            })

            if (!response.ok) throw new Error("Request failed");
            setSent(true);
            form.reset();
        } catch {
            setFailed(true);
        }
    }

    if (sent) {
        return (
            <div role="status" className="rounded-2xl bg-muted p-8 text-center">
                <h3 className="text-2xl font-semibold">{t("contact.thankYou")}</h3>
                <p className="mt-2 text-gray-muted-200">{t("contact.received")}</p>
            </div>
        )
    }

    return (
        <div className="flex w-full min-w-0 flex-col gap-12 rounded-xl bg-card p-8 shadow-lg dark:bg-brand-800 dark:shadow-brand-700">
            <div className="flex flex-col gap-2">
                <h2 className="text-2xl md:text-4xl font-semibold">{t("contact.formTitle")}</h2>
                <p className="text-gray-muted-200 dark:text-primary">{t("contact.formDescription")}</p>
            </div>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
                <FieldGroup>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Controller
                            name="name"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="name">{t("contact.fullName")}</FieldLabel>
                                    <Input
                                        {...field}
                                        id="name"
                                        autoComplete="name"
                                        placeholder="John Smith"
                                        aria-invalid={fieldState.invalid}
                                    />
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />

                        <Controller
                            name="phone"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="phone">{t("contact.phone")}</FieldLabel>
                                    <Input
                                        {...field}
                                        id="phone"
                                        type="tel"
                                        autoComplete="tel"
                                        placeholder="(404) 555-0123"
                                        aria-invalid={fieldState.invalid}
                                    />
                                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />
                    </div>

                    <Controller
                        name="email"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="email">{t("contact.emailRequired")}</FieldLabel>
                                <Input
                                    {...field}
                                    id="email"
                                    type="email"
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />

                    <Controller
                        name="services"
                        control={form.control}
                        render={({ field }) => (
                            <Field>
                            <FieldLabel>{t("contact.interested")}</FieldLabel>
                                <div className="flex flex-wrap gap-2">
                                    {SERVICES.map(({ value, labelKey }) => {
                                        const selected = field.value.includes(value);
                                        return (
                                            <Button
                                                key={value}
                                                type="button"
                                                variant={selected ? "primary" : "secondary"}
                                                className={selected
                                                    ? "dark:hover:bg-brand-500 dark:hover:text-brand-900 dark:active:bg-brand-500 dark:active:text-brand-900"
                                                    : "dark:hover:border-brand-500/60 dark:hover:bg-brand-700 dark:hover:text-paper"
                                                }
                                                aria-pressed={selected}
                                                onClick={() =>
                                                    field.onChange(
                                                        selected
                                                            ? field.value.filter((s) => s !== value)
                                                            : [...field.value, value],
                                                    )
                                                }
                                            >
                                                {t(labelKey)}
                                            </Button>
                                        );
                                    })}
                                </div>
                            </Field>
                        )}
                    />

                    <Controller
                        name="message"
                        control={form.control}
                        render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                                <FieldLabel htmlFor="message">{t("contact.projectMessage")}</FieldLabel>
                                <Textarea
                                    {...field}
                                    id="message"
                                    rows={5}
                                    placeholder={t("contact.messagePlaceholder")}
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />

                    <Button type="submit" size="lg" disabled={form.formState.isSubmitting}>
                        <LuSend />
                        {form.formState.isSubmitting ? t("contact.sending") : t("contact.send")}
                    </Button>

                    {failed && (
                        <p role="alert" className="text-center text-sm text-destructive">
                            {t("contact.failed")}
                        </p>
                    )}
                </FieldGroup>
            </form>
        </div>
    );
}
