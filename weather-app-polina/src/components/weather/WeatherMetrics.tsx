import React from "react";
import { useI18n } from "@/i18n";
import { useUnits } from "@/context/UnitsContext";

import {
    humidityWhiteIcon,
    pressureWhiteIcon,
    windWhiteIcon,
    uvWhiteIcon
} from "@/utils/weatherIcons";

interface WeatherMetricsProps {
    humidity: number;
    pressure: number;
    wind: number;
    uv?: number;
}

export const WeatherMetrics: React.FC<WeatherMetricsProps> = ({
                                                                  humidity,
                                                                  pressure,
                                                                  wind,
                                                                  uv
                                                              }) => {
    const { t } = useI18n();
    const { units } = useUnits();

    const blocks = [
        {
            icon: humidityWhiteIcon,
            label: t("humidity"),
            value: `${humidity}%`
        },
        {
            icon: windWhiteIcon,
            label: t("wind"),
            value: `${wind.toFixed(1)} ${units === "metric" ? "m/s" : "mph"}`
        },
        {
            icon: pressureWhiteIcon,
            label: t("pressure"),
            value: `${pressure} hPa`
        },
        {
            icon: uvWhiteIcon,
            label: t("uv"),
            value: uv != null ? uv.toFixed(1) : "--"
        }
    ];

    return (
        <div className="grid grid-cols-2 gap-x-8 gap-y-4 mt-2 select-none">
            {blocks.map((item) => (
                <div
                    key={item.label}
                    className="flex flex-col items-center text-center"
                >
                    <img
                        src={item.icon}
                        alt={item.label}
                        className="w-[50px] h-[45px] mb-1 dark:invert"
                    />

                    <span className="font-semibold text-base text-slate-900 dark:text-slate-100">
                        {item.value}
                    </span>

                    <span className="text-xs opacity-70 text-slate-700 dark:text-slate-300">
                        {item.label}
                    </span>
                </div>
            ))}
        </div>
    );
};
