import React, { useEffect, useState } from "react";
import { useI18n } from "@/i18n";

interface LocationBadgeProps {
    city: string;
    timezoneOffset?: number | null;
}

const LocationBadge: React.FC<LocationBadgeProps> = ({
                                                         city,
                                                         timezoneOffset,
                                                     }) => {
    const { lang, t } = useI18n();
    const [clock, setClock] = useState("");
    const [dateText, setDateText] = useState("");

    useEffect(() => {
        const sync = () => {
            const now = new Date();
            let adjusted = now;
            if (timezoneOffset != null) {
                const utc = now.getTime() + now.getTimezoneOffset() * 60000;
                adjusted = new Date(utc + timezoneOffset * 1000);
            }

            setClock(
                adjusted.toLocaleTimeString(lang === "ru" ? "ru-RU" : "en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: false,
                })
            );

            setDateText(
                adjusted.toLocaleDateString(lang === "ru" ? "ru-RU" : "en-US", {
                    weekday: "long",
                    month: "long",
                    day: "numeric",
                })
            );
        };

        sync();
        const id = setInterval(sync, 60000);
        return () => clearInterval(id);
    }, [timezoneOffset, lang]);

    return (
        <div className="card w-[380px] h-[220px] flex flex-col items-center justify-center select-none">
            <h2 className="mb-4 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {city || "—"}
            </h2>
            <div className="text-[48px] font-bold text-slate-900 dark:text-slate-100 leading-none">
                {clock || "--:--"}
            </div>
            <div className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                {dateText || t("loading")}
            </div>
        </div>
    );
};

export default LocationBadge;
