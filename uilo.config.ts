import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'component',
      name: 'UFormField',
      slug: 'form-field',
      siteId: 'kit',
      sitePath: 'components/form-field',
      category: { 'zh-CN': '表单', 'en-US': 'Form' },
      since: '0.1.0',
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
