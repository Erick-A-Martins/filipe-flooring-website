import { useEffect, useState } from "react";

function getColumns() {
    if (window.matchMedia("(min-width: 1024px)").matches) return 5;
    if (window.matchMedia("(min-width: 640px)").matches) return 4;

    return 2;
}

export function useColumns() {
    const [columns, setColumns] = useState(getColumns);

    useEffect(() => {
        const queries = [
            window.matchMedia("(min-width: 1024px)"),
            window.matchMedia("(min-width: 640px)"),
        ];

        const update = () => setColumns(getColumns());
        queries.forEach((q) => q.addEventListener("change", update));

        return () => queries.forEach((q) => q.removeEventListener("change", update));
    }, []);

    return columns;
}
