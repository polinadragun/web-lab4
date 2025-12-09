import {
    Coordinates,
    CitySuggestion,
    CurrentWeather,
    DailyForecast,
    HourlyForecast,
    AQI,
} from "@/services/types/types";

const API_ROOT = "https://api.openweathermap.org";
const KEY = import.meta.env.VITE_OWM_API_KEY as string;

async function safeJson<T>(resp: Response, errMsg: string): Promise<T> {
    if (!resp.ok) throw new Error(errMsg);
    return resp.json();
}

export async function searchCities(query: string): Promise<CitySuggestion[]> {
    if (!query) return [];
    const url = `${API_ROOT}/geo/1.0/direct?q=${encodeURIComponent(
        query
    )}&limit=5&appid=${KEY}`;
    return safeJson<CitySuggestion[]>(
        await fetch(url),
        "City search failed"
    );
}

export async function reverseGeocode(coords: Coordinates): Promise<string> {
    const url = `${API_ROOT}/geo/1.0/reverse?lat=${coords.lat}&lon=${coords.lon}&limit=1&appid=${KEY}`;
    const json = await safeJson<any[]>(await fetch(url), "Reverse geocoding failed");
    return json?.[0]?.name ?? "Unknown";
}

export async function fetchCurrentWeather(
    coords: Coordinates,
    units: string,
    lang: string
): Promise<CurrentWeather> {
    const url = `${API_ROOT}/data/2.5/weather?lat=${coords.lat}&lon=${coords.lon}&units=${units}&lang=${lang}&appid=${KEY}`;
    const raw = await safeJson<any>(
        await fetch(url),
        "Current weather request failed"
    );

    return {
        temp: raw.main.temp,
        feels_like: raw.main.feels_like,
        humidity: raw.main.humidity,
        pressure: raw.main.pressure,
        wind: raw.wind.speed,
        description: raw.weather[0].description,
        icon: raw.weather[0].icon,
        sunrise: raw.sys.sunrise,
        sunset: raw.sys.sunset,
        timezone: raw.timezone,
    };
}

export async function fetchForecast(
    coords: Coordinates,
    units: string,
    lang: string
): Promise<DailyForecast[]> {
    const url = `${API_ROOT}/data/2.5/forecast?lat=${coords.lat}&lon=${coords.lon}&units=${units}&lang=${lang}&appid=${KEY}`;
    const json = await safeJson<any>(
        await fetch(url),
        "Forecast request failed"
    );

    const grouped: Record<string, DailyForecast> = {};

    for (const entry of json.list) {
        const date = entry.dt_txt.split(" ")[0];
        if (!grouped[date]) {
            grouped[date] = {
                date,
                temp_min: entry.main.temp,
                temp_max: entry.main.temp,
                icon: entry.weather[0].icon,
                description: entry.weather[0].description,
            };
        } else {
            grouped[date].temp_min = Math.min(grouped[date].temp_min, entry.main.temp);
            grouped[date].temp_max = Math.max(grouped[date].temp_max, entry.main.temp);
        }
    }

    return Object.values(grouped).slice(0, 5);
}

export async function fetchHourlyForecast(
    coords: Coordinates,
    units: string,
    lang: string
): Promise<HourlyForecast[]> {
    const url = `${API_ROOT}/data/2.5/forecast?lat=${coords.lat}&lon=${coords.lon}&units=${units}&lang=${lang}&appid=${KEY}`;
    const json = await safeJson<any>(
        await fetch(url),
        "Hourly forecast request failed"
    );

    return json.list.slice(0, 8).map((item: any) => ({
        time: item.dt_txt,
        temp: item.main.temp,
        wind: item.wind.speed,
        windDeg: item.wind.deg ?? 0,
        icon: item.weather[0].icon,
    }));
}

export async function fetchAQI(coords: Coordinates): Promise<AQI> {
    const url = `${API_ROOT}/data/2.5/air_pollution?lat=${coords.lat}&lon=${coords.lon}&appid=${KEY}`;
    const json = await safeJson<any>(
        await fetch(url),
        "AQI request failed"
    );
    const d = json.list?.[0];

    return {
        aqi: d?.main?.aqi ?? 0,
        components: d?.components ?? {
            co: 0,
            no: 0,
            no2: 0,
            o3: 0,
            so2: 0,
            pm2_5: 0,
            pm10: 0,
            nh3: 0,
        },
    };
}

export async function fetchUV(coords: Coordinates): Promise<number | null> {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&hourly=uv_index`;
    const json = await safeJson<any>(
        await fetch(url),
        "UV request failed"
    );

    const hours: string[] = json?.hourly?.time ?? [];
    const uvVals: number[] = json?.hourly?.uv_index ?? [];

    if (!hours.length) return null;

    const isoHour = new Date().toISOString().slice(0, 13);
    let idx = hours.findIndex((t) => t.startsWith(isoHour));
    if (idx < 0) idx = 0;

    return uvVals[idx] ?? null;
}
