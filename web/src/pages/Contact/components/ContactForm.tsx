import { useState } from "react";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { LuSend } from "react-icons/lu";

const SERVICES = [
    "LVP Installation",
    "Hardwood Flooring",
    "Laminate Flooring",
    "Stair Installation",
];

const schema = z.object({
    name: z.string().min(2, "Please enter your full name."),
    phone: z.string().min(10, "Please enter a valid phone number."),
    email: z.email("Please enter a valid email address."),
    services: z.array(z.string()),
    message: z.string().min(10, "Tell us a bit more about your project."),
});

type FormValues = z.infer<typeof schema>

const ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT;

export function ContactForm() {

    const [sent, setSent] = useState(false);
    const [failed, setFailed] = useState(false);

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
                <h3 className="text-2xl font-semibold">Thank you!</h3>
                <p className="mt-2 text-gray-muted-200">We received your message and will get back to you as soon as possible.</p>
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-12 bg-card dark:bg-brand-800 p-8 rounded-xl shadow-lg dark:shadow-brand-700">
            <div className="flex flex-col gap-2">
                <h2 className="text-2xl md:text-4xl font-semibold">Send Us a Message</h2>
                <p className="text-gray-muted-200 dark:text-primary">Fill out the form below and we'll get back to you as soon as possible.</p>
            </div>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
                <FieldGroup>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Controller
                            name="name"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor="name">Full Name *</FieldLabel>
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
                                    <FieldLabel htmlFor="phone">Phone Number *</FieldLabel>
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
                                <FieldLabel htmlFor="email">Email *</FieldLabel>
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
                                <FieldLabel>What are you interested in? (optional)</FieldLabel>
                                <div className="flex flex-wrap gap-2">
                                    {SERVICES.map((service) => {
                                        const selected = field.value.includes(service);
                                        return (
                                            <Button
                                                key={service}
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
                                                            ? field.value.filter((s) => s !== service)
                                                            : [...field.value, service],
                                                    )
                                                }
                                            >
                                                {service}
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
                                <FieldLabel htmlFor="message">Tell us about your project *</FieldLabel>
                                <Textarea
                                    {...field}
                                    id="message"
                                    rows={5}
                                    placeholder="Rooms, approximate size, timeline..."
                                    aria-invalid={fieldState.invalid}
                                />
                                {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                            </Field>
                        )}
                    />

                    <Button type="submit" size="lg" disabled={form.formState.isSubmitting}>
                        <LuSend />
                        {form.formState.isSubmitting ? "Sending..." : "Send Message"}
                    </Button>

                    {failed && (
                        <p role="alert" className="text-center text-sm text-destructive">
                            Something went wrong. Please try again or contact us by email.
                        </p>
                    )}
                </FieldGroup>
            </form>
        </div>
    );
}
