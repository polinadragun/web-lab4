import React from "react";
import { Search } from "lucide-react";
import ThemeToggle from "@/components/layout/ThemeToggle";
import { Button } from "@/components/layout/Button";
import { SearchBar } from "@/components/search/SearchBar";

import { useGeolocation } from "@/hooks/useGeolocation";
import { reverseGeocode } from "@/services/api/owm";
import { useI18n } from "@/i18n";
import { useUnits } from "@/context/UnitsContext";

import { currentLocationIcon } from "@/utils/weatherIcons";

type Coords = { lat: number; lon: number };

interface HeaderProps {
    onSelect: (coords: Coords, name: string) => void;
    onCurrentLocation: (coords: Coords, name: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onSelect, onCurrentLocation }) => {
    const { getCurrent } = useGeolocation();
    const { lang, setLang, t } = useI18n();
    const { units, setUnits } = useUnits();

    const handleCurrent = async () => {
        const coords = await getCurrent();
        if (!coords) return;
        const name = await reverseGeocode(coords);
        onCurrentLocation(coords, name);
    };

    const activeColor = "text-[#4CBB17] font-extrabold";
    const inactiveColor = "opacity-50";

    return (
        <header className="w-[1160px] flex items-center justify-between mb-4 select-none">

            <div className="flex items-center gap-6">

                <ThemeToggle />

                <div className="flex items-center gap-2 text-lg">
                    <button
                        onClick={() => setLang("ru")}
                        className={lang === "ru" ? activeColor : inactiveColor}
                    >
                        RU
                    </button>

                    <span className="opacity-40">/</span>

                    <button
                        onClick={() => setLang("en")}
                        className={lang === "en" ? activeColor : inactiveColor}
                    >
                        EN
                    </button>
                </div>

                <div className="flex items-center gap-2 text-lg">
                    <button
                        onClick={() => setUnits("metric")}
                        className={units === "metric" ? activeColor : inactiveColor}
                    >
                        °C
                    </button>

                    <span className="opacity-40">/</span>

                    <button
                        onClick={() => setUnits("imperial")}
                        className={units === "imperial" ? activeColor : inactiveColor}
                    >
                        °F
                    </button>
                </div>
            </div>

            <div className="relative w-[420px]">
                <div className="flex items-center h-[52px] rounded-full bg-[#d9d9d9] dark:bg-[#444444] px-4 shadow-lg border border-black/40">
                    <Search className="mr-2 text-slate-600 dark:text-slate-200" />
                    <SearchBar
                        unstyled
                        onSelect={onSelect}
                        placeholder={t("search_placeholder")}
                        inputClassName="w-full bg-transparent outline-none text-slate-900 dark:text-slate-100 placeholder:text-slate-600 dark:placeholder:text-slate-300"
                        dropdownClassName="absolute left-0 top-full mt-2 bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-2 w-full max-h-60 overflow-y-auto z-50 border"
                    />
                </div>
            </div>

            <Button
                className="w-[240px] h-[60px] rounded-[30px] bg-[#4CBB17] hover:bg-[#3ea314]
                           text-white text-lg font-bold shadow-lg flex items-center gap-3 justify-center"
                onClick={handleCurrent}
            >
                <img
                    src={currentLocationIcon}
                    alt="current location"
                    className="w-[26px] h-[26px] dark:invert"
                />
                {t("current_location")}
            </Button>
        </header>
    );
};

export default Header;
