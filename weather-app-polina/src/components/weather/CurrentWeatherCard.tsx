import React from "react";
import type { CurrentWeather } from "@/services/types/types";
import { SunCycle } from "@/components/weather/SunCycle";
import { WeatherMetrics } from "@/components/weather/WeatherMetrics";
import { useUnits } from "@/context/UnitsContext";
import { useI18n } from "@/i18n";
import { Loader, ErrorState, EmptyState } from "@/components/common/States";
import { weatherIconMap } from "@/utils/weatherIcons";

interface Props {
    data?: CurrentWeather | null;
    loading?: boolean;
    error?: string | null;
    uv?: number | null;
}

export const CurrentWeatherCard: React.FC<Props> = ({
                                                        data,
                                                        loading,
                                                        error,
                                                        uv
                                                    }) => {
    const { units } = useUnits();
    const { t } = useI18n();

    if (loading) return <div className="card w-[760px] h-[220px]"><Loader /></div>;
    if (error) return <div className="card w-[760px] h-[220px]"><ErrorState msg={error} /></div>;
    if (!data) return <div className="card w-[760px] h-[220px]"><EmptyState /></div>;

    const temp = Math.round(data.temp);
    const feels = Math.round(data.feels_like);
    const unit = units === "metric" ? t("metric") : t("imperial");

    return (
        <div className="card w-[760px] h-[220px] flex justify-between px-6 py-4 select-none">
            <div className="flex flex-col justify-between">
                <div>
                    <div className="text-[48px] font-bold leading-none">
                        {temp}{unit}
                    </div>
                    <div className="mt-1 text-sm">
                        {t("feels_like")}:{" "}
                        <span className="font-semibold">
                            {feels}{unit}
                        </span>
                    </div>
                </div>

                <SunCycle sunrise={data.sunrise} sunset={data.sunset} />
            </div>

            <div className="flex flex-col items-center justify-center">
                <img
                    src={weatherIconMap[data.icon]}
                    className="w-[90px] h-[90px]"
                />
                <span className="mt-2 text-base font-semibold capitalize">
                    {data.description}
                </span>
            </div>

            <WeatherMetrics
                humidity={data.humidity}
                pressure={data.pressure}
                wind={data.wind}
                uv={uv ?? undefined}
            />
        </div>
    );
};
