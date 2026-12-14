import { ContactCard } from "@/pages/Contact/components/ContactCard.tsx";
import { contacts } from "@/pages/Contact/data.ts";

export function ContactMethods() {
    return (
        <div className="flex flex-col items-center w-full sm:w-[540px] lg:w-[430px] gap-4 lg:shrink-0">
            <ContactCard contacts={contacts} />
        </div>
    );
}
