import React from "react";
import type { Coordinates, DailyForecast } from "@/services/types/types";
import { useUnits } from "@/context/UnitsContext";
import { useI18n } from "@/i18n";
import { Loader, ErrorState, EmptyState } from "@/components/common/States";
import type { Lang } from "@/i18n";
import {weatherIconMap} from "@/utils/weatherIcons";

interface Props {
    coords: Coordinates | null;
    data: DailyForecast[] | null;
    loading: boolean;
    error: string | null;
}

export const ForecastList: React.FC<Props> = ({
                                                  data,
                                                  loading,
                                                  error,
                                              }) => {
    const { units } = useUnits();
    const { lang, t } = useI18n();

    if (loading)
        return (
            <div className="card w-[380px] h-[260px]">
                <Loader />
            </div>
        );
    if (error)
        return (
            <div className="card w-[380px] h-[260px]">
                <ErrorState msg={error} />
            </div>
        );
    if (!data || data.length === 0)
        return (
            <div className="card w-[380px] h-[260px]">
                <EmptyState />
            </div>
        );

    return (
        <div className="card w-[380px] h-[260px] flex flex-col">
      <span className="text-lg font-semibold mb-2 text-center">
        {t("forecast5")}
      </span>

            <div className="flex-1 flex flex-col gap-2">
                {data.map((d) => (
                    <div
                        key={d.date}
                        className="flex items-center justify-between text-sm"
                    >
                        <div className="flex items-center gap-2">
                            <img
                                src={weatherIconMap[d.icon]}
                                className="w-8 h-8"
                                alt={d.description}
                            />
                            <span className="font-semibold">
                {Math.round(d.temp_max)}
                                {units === "metric" ? "°C" : "°F"}
              </span>
                        </div>
                        <span className="text-xs">
              {formatDate(d.date, lang as Lang)}
            </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

function formatDate(dateStr: string, lang: Lang) {
    const d = new Date(dateStr);
    return d.toLocaleDateString(lang === "ru" ? "ru-RU" : "en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
    });
}
