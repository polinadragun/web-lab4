import React from "react";

export type City = {
    name: string;
    country: string;
    lat: number;
    lon: number;
    state?: string;
};

interface Props {
    items: City[];
    onPick: (coords: { lat: number; lon: number }, name: string) => void;
    className?: string;
}

export const SearchSuggestions: React.FC<Props> = ({
                                                       items,
                                                       onPick,
                                                       className = "",
                                                   }) => {
    if (!items.length) return null;

    return (
        <ul
            className={
                className ||
                "absolute z-20 w-full mt-2 p-2 bg-white dark:bg-slate-800 rounded-xl shadow-lg border max-h-60 overflow-y-auto"
            }
        >
            {items.map((entry, idx) => {
                const title = [entry.name, entry.state, entry.country]
                    .filter(Boolean)
                    .join(", ");

                return (
                    <li key={idx}>
                        <button
                            className="w-full text-left px-4 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
                            onClick={() =>
                                onPick({ lat: entry.lat, lon: entry.lon }, entry.name)
                            }
                        >
                            {title}
                        </button>
                    </li>
                );
            })}
        </ul>
    );
};
