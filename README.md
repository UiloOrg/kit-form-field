# UFormField Form field

English | [简体中文](https://github.com/UiloOrg/kit-form-field/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Container combining label, hint, error and control.

- Category：Form
- Since：0.1.0
- Repository：[UiloOrg/kit-form-field](https://github.com/UiloOrg/kit-form-field)
- Documentation：[uilo.dev/components/form-field](https://uilo.dev/components/form-field)

## Install

```bash
pnpm add @uilo/kit-form-field
```

## Usage

```ts
import { UFormField } from '@uilo/kit-form-field';
```

## Examples

### Basic usage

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

### Label, hint and error

```vue
<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';
import { UInput } from '@uilo/kit-input';
import { UTextarea } from '@uilo/kit-textarea';
import { ref } from 'vue';

import { UFormField } from '@uilo/kit-form-field';

const name = ref('demo');
const description = ref('');
const callback = ref('');
</script>

<template>
  <div class="example-column">
    <UFormField html-for="custom-label" label-position="inline">
      <template #label>
        <span class="field-label">
          Custom label
          <UIcon name="info" size="sm" aria-label="Hint" />
        </span>
      </template>
      <UInput id="custom-label" placeholder="Labels can contain icons and custom content" />
    </UFormField>
    <UFormField label="Release notes" hint="Markdown supported, up to 500 characters">
      <UTextarea v-model="description" :rows="3" placeholder="What changed" />
    </UFormField>
    <UFormField label="App name" required error="Name is already taken" html-for="field-name">
      <UInput id="field-name" v-model="name" invalid />
    </UFormField>
    <UFormField label="Callback URL">
      <template #message>
        <span class="field-message">
          <UIcon name="warning" size="sm" aria-hidden="true" />
          HTTPS is required
        </span>
      </template>
      <UInput v-model="callback" placeholder="https://example.com/callback" />
    </UFormField>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: 420px;
}

.field-label,
.field-message {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
}

.field-message {
  color: var(--uilo-color-state-warning-fg);
}
</style>
```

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
