import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { dictionary, type Locale } from "@/lib/i18n";

const resources = {
  en: { translation: dictionary.en },
  ar: { translation: dictionary.ar },
};

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: "en",
    fallbackLng: "en",
    supportedLngs: ["en", "ar"],
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
    returnNull: false,
  });
}

export { i18n };
export type { Locale };
