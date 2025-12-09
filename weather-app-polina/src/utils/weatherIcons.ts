import ClearIcon from "@/assets/icons/clear-2.svg";
import CloudsIcon from "@/assets/icons/clouds-1.svg";

import RainIcon from "@/assets/icons/rain-1.svg";
import DrizzleIcon from "@/assets/icons/drizzle-1.svg";
import MistIcon from "@/assets/icons/mist-1.svg";

import sunriseWhiteIcon from "@/assets/icons/sunrise-white-1.svg";
import sunsetWhiteIcon from "@/assets/icons/sunset-white-1.svg";

import humidityWhiteIcon from "@/assets/icons/humidity-1.svg";
import pressureWhiteIcon from "@/assets/icons/pressure-white-1.svg";
import uvWhiteIcon from "@/assets/icons/uv-white-1.svg";
import windWhiteIcon from "@/assets/icons/wind-1.svg";

import NavigationIcon from "@/assets/icons/navigation.svg";

import currentLocationIcon from "@/assets/icons/currentLocationIcon.svg";

export const weatherIconMap: Record<string, string> = {
    "01d": ClearIcon,
    "01n": ClearIcon,
    "02d": CloudsIcon,
    "02n": CloudsIcon,
    "03d": CloudsIcon,
    "03n": CloudsIcon,
    "04d": CloudsIcon,
    "04n": CloudsIcon,
    "09d": RainIcon,
    "09n": RainIcon,
    "10d": RainIcon,
    "10n": RainIcon,
    "11d": DrizzleIcon,
    "11n": DrizzleIcon,
    "50d": MistIcon,
    "50n": MistIcon,
};

export {
    sunriseWhiteIcon,
    sunsetWhiteIcon,
    humidityWhiteIcon,
    pressureWhiteIcon,
    uvWhiteIcon,
    windWhiteIcon,
    NavigationIcon,
    currentLocationIcon,
};
