import 'react-i18next'

import en from '@translations/languages/en'

declare module 'i18next' {
  // eslint-disable-next-line no-unused-vars
  interface CustomTypeOptions {
    resources: typeof en
  }
}
