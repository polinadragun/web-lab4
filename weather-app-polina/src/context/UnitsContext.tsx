import React, { createContext, useContext } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export type Units = "metric" | "imperial";

interface UnitsContextState {
    units: Units;
    setUnits: React.Dispatch<React.SetStateAction<Units>>;
}

const UnitsCtx = createContext<UnitsContextState | undefined>(undefined);

export const UnitsProvider: React.FC<{ children: React.ReactNode }> = ({
                                                                           children,
                                                                       }) => {
    const [units, setUnits] = useLocalStorage<Units>("units", "metric");

    return (
        <UnitsCtx.Provider value={{ units, setUnits }}>{children}</UnitsCtx.Provider>
    );
};

export const useUnits = () => {
    const ctx = useContext(UnitsCtx);
    if (!ctx) {
        throw new Error("useUnits must be used within UnitsProvider");
    }
    return ctx;
};
