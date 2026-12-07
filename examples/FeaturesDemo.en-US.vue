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
      <template #default="{ describedBy, labelledBy }">
        <UInput
          id="custom-label"
          :aria-labelledby="labelledBy"
          :aria-describedby="describedBy"
          placeholder="Labels can contain icons and custom content"
        />
      </template>
      <template #label>
        <span class="field-label">
          Custom label
          <UIcon name="info" size="sm" aria-label="Hint" />
        </span>
      </template>
    </UFormField>
    <UFormField
      v-slot="{ describedBy }"
      label="Release notes"
      hint="Markdown supported, up to 500 characters"
    >
      <UTextarea
        v-model="description"
        :rows="3"
        :aria-describedby="describedBy"
        placeholder="What changed"
      />
    </UFormField>
    <UFormField
      v-slot="{ describedBy, invalid, required }"
      label="App name"
      required
      error="Name is already taken"
      html-for="field-name"
    >
      <UInput
        id="field-name"
        v-model="name"
        :invalid="invalid"
        :required="required"
        :aria-describedby="describedBy"
      />
    </UFormField>
    <UFormField label="Callback URL">
      <template #default="{ describedBy }">
        <UInput
          v-model="callback"
          :aria-describedby="describedBy"
          placeholder="https://example.com/callback"
        />
      </template>
      <template #message>
        <span class="field-message">
          <UIcon name="warning" size="sm" aria-hidden="true" />
          HTTPS is required
        </span>
      </template>
    </UFormField>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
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
