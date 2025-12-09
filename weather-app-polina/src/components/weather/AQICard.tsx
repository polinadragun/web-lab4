import React from "react";
import type { AQI } from "@/services/types/types";
import { Loader, ErrorState, EmptyState } from "@/components/common/States";
import { getAqiInfo } from "@/utils/aqi";
import { useI18n } from "@/i18n";

interface Props {
    data?: AQI | null;
    loading?: boolean;
    error?: string | null;
}

export const AqiCard: React.FC<Props> = ({ data, loading, error }) => {
    const { t } = useI18n();

    if (loading)
        return (
            <div className="card w-[380px] h-[200px]">
                <Loader />
            </div>
        );
    if (error)
        return (
            <div className="card w-[380px] h-[200px]">
                <ErrorState msg={error} />
            </div>
        );
    if (!data)
        return (
            <div className="card w-[380px] h-[200px]">
                <EmptyState />
            </div>
        );

    const info = getAqiInfo(data.aqi);

    return (
        <div className="card w-[380px] h-[200px] flex flex-col justify-between px-5 py-4 select-none">
      <span className="text-lg font-semibold text-center">
        {t("aqi")}
      </span>

            <div className="flex justify-center items-baseline gap-3">
        <span
            className="text-[40px] font-bold"
            style={{ color: info.color }}
        >
          {data.aqi}
        </span>
                <span
                    className="text-lg font-semibold"
                    style={{ color: info.color }}
                >
          {info.label}
        </span>
            </div>

            <div className="grid grid-cols-3 gap-1 text-xs opacity-80">
                <span>{t("pm25")}: {data.components.pm2_5}</span>
                <span>{t("pm10")}: {data.components.pm10}</span>
                <span>{t("o3")}: {data.components.o3}</span>
                <span>{t("no2")}: {data.components.no2}</span>
                <span>{t("so2")}: {data.components.so2}</span>
                <span>{t("co")}: {data.components.co}</span>
            </div>
        </div>
    );
};
