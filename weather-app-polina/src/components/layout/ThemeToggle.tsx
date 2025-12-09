import React from "react";
import { ToggleSwitch } from "@/components/layout/ToggleSwitch";
import { useTheme } from "@/hooks/useTheme";
import { useI18n } from "@/i18n";

const ThemeToggle: React.FC = () => {
    const { theme, toggleTheme } = useTheme();
    const { t } = useI18n();

    return (
        <ToggleSwitch
            value={theme === "light"}
            onToggle={toggleTheme}
            label={t("light_mode")}
        />
    );
};

export default ThemeToggle;
