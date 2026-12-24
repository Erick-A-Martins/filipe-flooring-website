import { FaLocationArrow } from "react-icons/fa";
import type { IconType } from "react-icons";

type ContactItem = {
    id: number,
    title: string,
    contact: string,
    icon: IconType,
    link?: string,
}

type ContactCardProps = {
    contacts: ContactItem[],
}

export function ContactCard({contacts}: ContactCardProps) {
    return (
        contacts.map(({id, title, contact, icon, link}) => {
            const Icon = icon;

            return (
                <div
                    key={id}
                    className="flex gap-4
                        items-center justify-between
                        p-6 py-8 md:py-12
                        bg-card dark:bg-brand-800 rounded-xl shadow-lg w-full dark:shadow-md dark:shadow-brand-700"
                >
                    <div className="flex gap-4 items-center">
                        <div className="w-fit h-fit rounded-lg p-3 bg-green-translucent">
                            <Icon className="size-5 text-brand-800 dark:text-primary" />
                        </div>

                        <div className="flex flex-col">
                            <span className="text-sm text-gray-muted-200 dark:text-primary">{title}</span>
                            <span className="text-sm md:text-base font-semibold">{contact}</span>
                        </div>
                    </div>

                    {link && (
                        <div
                            className="cursor-pointer p-4 rounded-full mb-auto hover:bg-green-translucent transition-colors duration-400">
                            <a href={link}>
                                <FaLocationArrow className="size-3 text-brand-500"/>
                            </a>
                        </div>
                    )}

                </div>
            );
        })
    );
}
