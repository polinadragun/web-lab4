import React from "react";

interface ToggleSwitchProps {
    value: boolean;
    onToggle: () => void;
    label: string;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
                                                              value,
                                                              onToggle,
                                                              label,
                                                          }) => {
    return (
        <div className="flex flex-col items-center w-[120px]">
            <button
                onClick={onToggle}
                className="relative w-16 h-8 rounded-full bg-[#d9d9d9] flex items-center transition-colors"
            >
        <span
            className={`absolute w-6 h-6 rounded-full bg-[#111111] shadow-md transform transition-transform duration-300 ${
                value ? "translate-x-8" : "translate-x-1"
            }`}
        />
            </button>
            <span className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-200">
        {label}
      </span>
        </div>
    );
};
