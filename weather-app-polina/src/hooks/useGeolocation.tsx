import { useCallback } from "react";
import type { Coordinates } from "@/services/types/types";

export function useGeolocation() {
    const getCurrent = useCallback(
        (): Promise<Coordinates | null> =>
            new Promise((resolve) => {
                if (!navigator.geolocation) {
                    resolve(null);
                    return;
                }

                navigator.geolocation.getCurrentPosition(
                    (pos) =>
                        resolve({
                            lat: pos.coords.latitude,
                            lon: pos.coords.longitude,
                        }),
                    () => resolve(null)
                );
            }),
        []
    );

    return { getCurrent };
}
