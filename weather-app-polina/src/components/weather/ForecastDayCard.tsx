import React from "react";
import type { Coordinates, HourlyForecast, Units } from "@/services/types/types";
import { useUnits } from "@/context/UnitsContext";
import { useI18n } from "@/i18n";
import { useTheme } from "@/hooks/useTheme";
import { Loader, ErrorState, EmptyState } from "@/components/common/States";
import { weatherIconMap, NavigationIcon } from "@/utils/weatherIcons";
import { cn } from "@/lib/utils";

interface Props {
    coords: Coordinates | null;
    data: HourlyForecast[] | null;
    loading: boolean;
    error: string | null;
}

export const ForecastDayCard: React.FC<Props> = ({
                                                     data,
                                                     loading,
                                                     error
                                                 }) => {
    const { t } = useI18n();

    if (loading)
        return <div className="card w-[760px] h-[260px]"><Loader /></div>;

    if (error)
        return <div className="card w-[760px] h-[260px]"><ErrorState msg={error} /></div>;

    if (!data || data.length === 0)
        return <div className="card w-[760px] h-[260px]"><EmptyState /></div>;

    return (
        <div className="card w-[760px] h-[260px] flex flex-col select-none">
            <span className="text-lg font-semibold text-center mb-2">{t("hourly")}</span>

            <div className="flex-1 flex justify-center items-center">
                <div className="flex gap-3">
                    {data.slice(0, 5).map(h => <HourBlock h={h} key={h.time} />)}
                </div>
            </div>
        </div>
    );
};


const HourBlock: React.FC<{ h: HourlyForecast }> = ({ h }) => {
    const { units } = useUnits();
    const { lang } = useI18n();
    const { theme } = useTheme();

    const isDay = isDayTime(h.time);

    const bgClass =
        theme === "dark"
            ? "bg-[#2A2A2A]"
            : isDay
                ? "bg-gradient-to-b from-[#F8A934] to-[#FFF5D7]"
                : "bg-gradient-to-b from-[#2F3C7E] to-[#6E85D2]";

    return (
        <div
            className={cn(
                "w-[130px] h-[200px] rounded-[28px] px-3 py-3 shadow-md text-white",
                "flex flex-col justify-between items-center",
                bgClass
            )}
        >
            <span className="text-xs font-semibold">{formatHour(h.time, lang)}</span>

            <img src={weatherIconMap[h.icon]} className="w-12 h-12" alt="" />

            <span className="text-sm font-semibold">
                {Math.round(h.temp)} {units === "metric" ? "°C" : "°F"}
            </span>

            <div className="flex flex-col items-center text-xs opacity-90">
                <img
                    src={NavigationIcon}
                    className="w-5 h-5 mb-1"
                    style={{ transform: `rotate(${h.windDeg}deg)` }}
                />
                <span>{formatWind(h.wind, units)}</span>
            </div>
        </div>
    );
};


function isDayTime(ts: string) {
    const h = new Date(ts).getHours();
    return h >= 6 && h < 18;
}

function formatHour(ts: string, lang: "en" | "ru") {
    return new Date(ts).toLocaleTimeString(lang === "ru" ? "ru-RU" : "en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    });
}

function formatWind(w: number, units: Units) {
    return units === "imperial" ? `${Math.round(w * 2.237)} mph` : `${Math.round(w)} m/s`;
}
