import React from "react";
import { useI18n } from "@/i18n";

export const Loader: React.FC = () => {
    const { t } = useI18n();
    return (
        <div className="w-full h-full flex flex-col items-center justify-center gap-4 opacity-70">
            <span className="text-xl">{t("loading")}</span>
        </div>
    );
};

export const ErrorState: React.FC<{ msg?: string }> = ({ msg }) => {
    const { t } = useI18n();
    const text = msg ? `${t("error")}: ${msg}` : t("error");

    return (
        <div className="w-full h-full flex items-center justify-center text-red-600 dark:text-red-400">
            {text}
        </div>
    );
};

export const EmptyState: React.FC = () => {
    const { t } = useI18n();
    return (
        <div className="w-full h-full flex items-center justify-center opacity-60">
            {t("empty")}
        </div>
    );
};
