import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app";
import "./styles/index.css";

import { ThemeProvider } from "@/context/ThemeContext";
import { UnitsProvider } from "@/context/UnitsContext";
import { I18nProvider } from "@/i18n";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
    <React.StrictMode>
        <ThemeProvider>
            <UnitsProvider>
                <I18nProvider>
                    <App />
                </I18nProvider>
            </UnitsProvider>
        </ThemeProvider>
    </React.StrictMode>
);
