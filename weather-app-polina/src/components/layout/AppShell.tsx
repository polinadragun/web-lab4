import React from "react";
import Header from "@/components/layout/Header";
import LocationBadge from "@/components/search/LocationBadge";
import { CurrentWeatherCard } from "@/components/weather/CurrentWeatherCard";
import { ForecastList } from "@/components/weather/ForecastList";
import { ForecastDayCard } from "@/components/weather/ForecastDayCard";
import { AqiCard } from "@/components/weather/AQICard";
import { useUnits } from "@/context/UnitsContext";
import { useI18n } from "@/i18n";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useWeather } from "@/hooks/useWeather";
import type { Coordinates } from "@/services/types/types";

export const AppShell: React.FC = () => {
    const { units } = useUnits();
    const { lang } = useI18n();

    const [coords, setCoords] = useLocalStorage<Coordinates | null>(
        "coords",
        null
    );
    const [city, setCity] = useLocalStorage<string>("city", "");

    const { current, forecast, hourly, aqi, uv } = useWeather(
        coords,
        units,
        lang
    );

    const selectLocation = (c: Coordinates, name: string) => {
        setCoords(c);
        setCity(name);
    };

    return (
        <div className="bg-theme text-theme rounded-3xl p-6 card w-[1200px]">
            <Header
                onSelect={selectLocation}
                onCurrentLocation={selectLocation}
            />

            <div className="flex flex-col gap-4 mt-4">
                <div className="flex gap-4">
                    <LocationBadge
                        city={city}
                        timezoneOffset={current.data?.timezone ?? null}
                    />
                    <CurrentWeatherCard
                        data={current.data}
                        loading={current.loading}
                        error={current.error}
                        uv={uv.data}
                    />
                </div>

                <div className="flex gap-4">
                    <ForecastList
                        coords={coords}
                        data={forecast.data}
                        loading={forecast.loading}
                        error={forecast.error}
                    />
                    <ForecastDayCard
                        coords={coords}
                        data={hourly.data}
                        loading={hourly.loading}
                        error={hourly.error}
                    />
                </div>

                <div className="flex justify-end">
                    <AqiCard
                        data={aqi.data}
                        loading={aqi.loading}
                        error={aqi.error}
                    />
                </div>
            </div>
        </div>
    );
};
