import React, { createContext, useContext, useMemo, useState } from "react";

export type Lang = "en" | "ru";

interface Dictionary {
    [key: string]: { en: string; ru: string };
}

const dict: Dictionary = {
    loading: { en: "Loading...", ru: "Загрузка..." },
    error: { en: "Error", ru: "Ошибка" },
    empty: { en: "No data", ru: "Нет данных" },
    search_placeholder: {
        en: "Search for your preferred city...",
        ru: "Найдите нужный город...",
    },
    current_location: { en: "Current Location", ru: "Текущая локация" },
    feels_like: { en: "Feels like", ru: "Ощущается как" },
    metric: { en: "°C", ru: "°C" },
    imperial: { en: "°F", ru: "°F" },
    sunrise: { en: "Sunrise", ru: "Восход" },
    sunset: { en: "Sunset", ru: "Закат" },
    humidity: { en: "Humidity", ru: "Влажность" },
    wind: { en: "Wind", ru: "Ветер" },
    pressure: { en: "Pressure", ru: "Давление" },
    uv: { en: "UV index", ru: "Индекс UV" },
    forecast5: { en: "5 Days Forecast", ru: "Прогноз на 5 дней" },
    hourly: { en: "Hourly Forecast", ru: "Почасовой прогноз" },
    aqi: { en: "Air Quality", ru: "Качество воздуха" },
    pm25: { en: "PM2.5", ru: "PM2.5" },
    pm10: { en: "PM10", ru: "PM10" },
    o3: { en: "O₃", ru: "O₃" },
    no2: { en: "NO₂", ru: "NO₂" },
    so2: { en: "SO₂", ru: "SO₂" },
    co: { en: "CO", ru: "CO" },
    light_mode: { en: "Light Mode", ru: "Светлая тема" },
    language: { en: "English", ru: "Русский" },
};

interface I18nContextValue {
    lang: Lang;
    setLang: (l: Lang) => void;
    t: (key: keyof typeof dict) => string;
}

const I18nCtx = createContext<I18nContextValue | undefined>(undefined);

const getInitialLang = (): Lang => {
    const saved = localStorage.getItem("lang");
    return saved === "ru" || saved === "en" ? saved : "en";
};

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [lang, setLang] = useState<Lang>(getInitialLang);

    const value = useMemo<I18nContextValue>(
        () => ({
            lang,
            setLang: (l: Lang) => {
                localStorage.setItem("lang", l);
                setLang(l);
            },
            t: (key) => dict[key][lang],
        }),
        [lang]
    );

    return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
};

export const useI18n = () => {
    const ctx = useContext(I18nCtx);
    if (!ctx) throw new Error("useI18n must be used within I18nProvider");
    return ctx;
};
