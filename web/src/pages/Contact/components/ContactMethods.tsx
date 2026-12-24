import { ContactCard } from "@/pages/Contact/components/ContactCard";
import { contacts } from "@/pages/Contact/data";
import { useTranslation } from "react-i18next";

export function ContactMethods() {
    const { t } = useTranslation();
    return (
        <div className="flex flex-col items-center w-full sm:w-[540px] lg:w-[430px] gap-4 lg:shrink-0">
            <ContactCard contacts={contacts.map(({ id, icon, link, titleKey, contact, contactKey }) => ({
                id,
                icon,
                link,
                title: t(titleKey),
                contact: contactKey ? t(contactKey) : (contact ?? ""),
            }))} />
        </div>
    );
}
