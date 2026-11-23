# UFormField Form field

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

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
    <UFormField label="App ID" hint="Lowercase letters, digits and dots" html-for="app-id">
      <UInput id="app-id" placeholder="com.example.app" />
    </UFormField>
    <UFormField label="Email" required html-for="email">
      <UInput id="email" type="email" placeholder="dev@example.com" />
    </UFormField>
    <UFormField label="Callback URL" error="Invalid URL" html-for="callback">
      <UInput id="callback" invalid model-value="ftp://" />
    </UFormField>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: 420px;
}
</style>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Custom label and message slots

## API

### Props

| Prop        | Type      | Default | Description                                 |
| ----------- | --------- | ------- | ------------------------------------------- |
| `label?`    | `string`  | `—`     | Label text.                                 |
| `hint?`     | `string`  | `—`     | Helper text shown when there is no error.   |
| `error?`    | `string`  | `—`     | Error text, takes precedence over the hint. |
| `required?` | `boolean` | `false` | Show a required marker.                     |
| `htmlFor?`  | `string`  | `—`     | Id of the associated control.               |
| `id?`       | `string`  | `—`     | Container id.                               |

### Slots

| Slot      | Description   |
| --------- | ------------- |
| `default` | Form control. |
| `label`   | —             |
| `message` | —             |
