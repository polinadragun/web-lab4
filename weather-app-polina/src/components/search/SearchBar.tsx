import React, { useEffect, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { searchCities } from "@/services/api/owm";
import { SearchSuggestions, City } from "@/components/search/SearchSuggestions";

type GeoPoint = { lat: number; lon: number };

interface SearchBarProps {
    onSelect: (coords: GeoPoint, name: string) => void;
    placeholder?: string;
    unstyled?: boolean;
    inputClassName?: string;
    dropdownClassName?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
                                                        onSelect,
                                                        placeholder = "Search for your preferred city...",
                                                        unstyled = false,
                                                        inputClassName = "",
                                                        dropdownClassName = "",
                                                    }) => {
    const [query, setQuery] = useState("");
    const debounced = useDebounce(query, 400);
    const [matches, setMatches] = useState<City[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!debounced) {
            setMatches([]);
            return;
        }
        let cancelled = false;
        setLoading(true);

        searchCities(debounced)
            .then((list) => !cancelled && setMatches(list))
            .finally(() => !cancelled && setLoading(false));

        return () => {
            cancelled = true;
        };
    }, [debounced]);

    const choose = (coords: GeoPoint, name: string) => {
        onSelect(coords, name);
        setQuery("");
        setMatches([]);
    };

    const inputEl = (
        <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className={
                inputClassName ||
                "w-full h-10 px-3 rounded-md bg-slate-100 dark:bg-slate-800 outline-none"
            }
        />
    );

    if (unstyled) {
        return (
            <>
                {inputEl}
                <SearchSuggestions
                    items={matches}
                    onPick={choose}
                    className={dropdownClassName}
                />
                {loading && (
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs opacity-60">
            ...
          </span>
                )}
            </>
        );
    }

    return (
        <div className="relative w-full">
            {inputEl}
            {loading && (
                <div className="absolute top-full right-3 pt-1 text-xs opacity-60">
                    ...
                </div>
            )}
            <SearchSuggestions
                items={matches}
                onPick={choose}
                className={dropdownClassName}
            />
        </div>
    );
};
