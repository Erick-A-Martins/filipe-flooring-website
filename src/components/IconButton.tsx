import type { ReactNode } from "react";

type IconButtonProps = {
    href: string,
    label: string,
    children: ReactNode
}

export function IconButton({ href, label, children }: IconButtonProps) {
    return (
        <a
            href={href}
            aria-label={label}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border rounded-full p-3 border-[#6b6b6b] hover:border-wood
            transition-all duration-300 active:scale-95 group"
        >
            {children}
        </a>
    );
}
