import React from "react";
import sunriseWhiteIcon from "@/assets/icons/sunrise-white-1.svg";
import sunsetWhiteIcon from "@/assets/icons/sunset-white-1.svg";
import dayjs from "dayjs";
import { useI18n } from "@/i18n";

export const SunCycle: React.FC<{ sunrise?: number; sunset?: number }> = ({
                                                                              sunrise,
                                                                              sunset
                                                                          }) => {
    const { t } = useI18n();

    const toTime = (v?: number) =>
        v ? dayjs(v * 1000).format("HH:mm") : "--:--";

    return (
        <div className="flex flex-col gap-4 mt-2">
            <div className="flex items-center gap-3">
                <img src={sunriseWhiteIcon} className="w-6 h-6 dark:invert" />
                <div className="flex flex-col items-center">
                    <span className="text-sm font-semibold">{t("sunrise")}</span>
                    <span className="text-xs">{toTime(sunrise)}</span>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <img src={sunsetWhiteIcon} className="w-6 h-6 dark:invert" />
                <div className="flex flex-col items-center">
                    <span className="text-sm font-semibold">{t("sunset")}</span>
                    <span className="text-xs">{toTime(sunset)}</span>
                </div>
            </div>
        </div>
    );
};
