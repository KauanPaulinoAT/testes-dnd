import de from "./languages/de"
import en from "./languages/en"
import es from "./languages/es"
import pt from "./languages/pt"
import th from "./languages/th"
import i18n from "i18next"
import { initReactI18next } from "react-i18next"

const resources = {
  en,
  pt,
  es,
  de,
  th,
}

i18n.use(initReactI18next).init({
  resources,
  lng: "pt",
  fallbackLng: "pt",
  interpolation: {
    escapeValue: false,
  },
})

export default i18n
