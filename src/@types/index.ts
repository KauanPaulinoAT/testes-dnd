import { useProvider } from '@services/useProviders'
import { en } from '@translations/languages/en'
import { createLanguage } from '@utils/createLanguage'
import { ReactNode } from 'react'

// Context
export interface ContextProps {
  children: ReactNode
}

// Theme
export type ThemeMode = 'light' | 'dark'

// Translations
export type Language = 'en' | 'es' | 'pt' | 'de' | 'th'
export type ILanguagePreset = typeof en
const english = createLanguage(en, 'en')

export type ILanguage = typeof english.translation

export type TranslationKey = keyof ILanguage

// Services
export type Provider = ''
export type ProviderKey = keyof ReturnType<typeof useProvider>['Providers']

// Mui
export type MuiColor =
  | 'inherit'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'error'
  | 'info'
  | 'warning'

export type MuiFontSize = 'inherit' | 'small' | 'large' | 'medium' | undefined
