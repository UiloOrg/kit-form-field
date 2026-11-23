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
