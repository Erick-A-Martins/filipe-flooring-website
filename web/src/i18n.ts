import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import en from "@/locales/en/translation.json";
import es from "@/locales/es/translation.json";
import fr from "@/locales/fr/translation.json";
import hi from "@/locales/hi/translation.json";
import it from "@/locales/it/translation.json";
import ko from "@/locales/ko/translation.json";
import pt from "@/locales/pt/translation.json";
import vi from "@/locales/vi/translation.json";
import zh from "@/locales/zh/translation.json";

void i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            en: { translation: en },
            es: { translation: es },
            fr: { translation: fr },
            hi: { translation: hi },
            it: { translation: it },
            ko: { translation: ko },
            pt: { translation: pt },
            vi: { translation: vi },
            zh: { translation: zh },
        },

        supportedLngs: ["en", "es", "fr", "hi", "it", "ko", "pt", "vi", "zh"],
        fallbackLng: "en",
        load: "languageOnly",

        detection: {
            order: ["localStorage", "navigator"],
            lookupLocalStorage: "filipe-flooring-language",
            caches: ["localStorage"],
        },

        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
