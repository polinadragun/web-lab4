import { useEffect, useState } from "react";
import type {
    Coordinates,
    CurrentWeather,
    DailyForecast,
    HourlyForecast,
    AQI,
} from "@/services/types/types";
import {
    fetchAQI,
    fetchCurrentWeather,
    fetchForecast,
    fetchHourlyForecast,
    fetchUV,
} from "@/services/api/owm";

interface BlockState<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
}

function createBlockState<T>(): BlockState<T> {
    return { data: null, loading: false, error: null };
}

export function useWeather(
    coords: Coordinates | null,
    units: string,
    lang: string
) {
    const [current, setCurrent] = useState<BlockState<CurrentWeather>>(
        createBlockState
    );
    const [forecast, setForecast] = useState<BlockState<DailyForecast[]>>(
        createBlockState
    );
    const [hourly, setHourly] = useState<BlockState<HourlyForecast[]>>(
        createBlockState
    );
    const [aqi, setAqi] = useState<BlockState<AQI>>(createBlockState);
    const [uv, setUv] = useState<BlockState<number | null>>(createBlockState);

    useEffect(() => {
        if (!coords) return;

        let cancelled = false;

        const wrap = async <T,>(
            setter: (s: BlockState<T>) => void,
            fn: () => Promise<T>
        ) => {
            setter({ data: null, loading: true, error: null });
            try {
                const res = await fn();
                if (!cancelled) setter({ data: res, loading: false, error: null });
            } catch (e: any) {
                if (!cancelled)
                    setter({
                        data: null,
                        loading: false,
                        error: e?.message ?? "Request failed",
                    });
            }
        };

        wrap(setCurrent, () => fetchCurrentWeather(coords, units, lang));
        wrap(setForecast, () => fetchForecast(coords, units, lang));
        wrap(setHourly, () => fetchHourlyForecast(coords, units, lang));
        wrap(setAqi, () => fetchAQI(coords));
        wrap(setUv, () => fetchUV(coords));

        return () => {
            cancelled = true;
        };
    }, [coords?.lat, coords?.lon, units, lang]);

    return { current, forecast, hourly, aqi, uv };
}
