# UFormField Form field

English | [简体中文](https://github.com/UiloOrg/kit-form-field/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Container combining label, hint, error and control.

- Category：Form
- Since：0.1.0
- Repository：[UiloOrg/kit-form-field](https://github.com/UiloOrg/kit-form-field)

## Install

```bash
pnpm add @uilo/kit-form-field
```

## Usage

```vue
<script setup lang="ts">
import { UInput } from '@uilo/kit-input';

import { UFormField } from '@uilo/kit-form-field';
</script>

<template>
  <div class="example-column">
    <section class="demo-item">
      <h3 class="demo-item__title">Label and hint</h3>
      <UFormField label="App ID" hint="Lowercase letters, digits and dots" html-for="app-id">
        <UInput id="app-id" placeholder="com.example.app" />
      </UFormField>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Required field</h3>
      <UFormField label="Email" required html-for="email">
        <UInput id="email" type="email" placeholder="dev@example.com" />
      </UFormField>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Error state</h3>
      <UFormField label="Callback URL" error="Invalid URL" html-for="callback">
        <UInput id="callback" invalid model-value="ftp://" />
      </UFormField>
    </section>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: 420px;
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Label, hint and error

## API

### Props

| Prop             | Type                | Default | Description                                 |
| ---------------- | ------------------- | ------- | ------------------------------------------- |
| `label?`         | `string`            | `—`     | Label text.                                 |
| `hint?`          | `string`            | `—`     | Helper text shown when there is no error.   |
| `error?`         | `string`            | `—`     | Error text, takes precedence over the hint. |
| `required?`      | `boolean`           | `false` | Show a required marker.                     |
| `htmlFor?`       | `string`            | `—`     | Id of the associated control.               |
| `id?`            | `string`            | `—`     | Container id.                               |
| `labelPosition?` | `FormLabelPosition` | `—`     | —                                           |

### Slots

| Slot      | Payload | Description   |
| --------- | ------- | ------------- |
| `default` | —       | Form control. |
| `label`   | —       | —             |
| `message` | —       | —             |
