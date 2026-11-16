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
