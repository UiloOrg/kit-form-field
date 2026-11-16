<script setup lang="ts">
import { UInput } from '@uilo/kit-input';

import { UFormField } from '@uilo/kit-form-field';
</script>

<template>
  <div class="example-column">
    <UFormField label="应用 ID" hint="小写字母、数字与点" html-for="app-id">
      <UInput id="app-id" placeholder="com.example.app" />
    </UFormField>
    <UFormField label="邮箱" required html-for="email">
      <UInput id="email" type="email" placeholder="dev@example.com" />
    </UFormField>
    <UFormField label="回调地址" error="地址不合法" html-for="callback">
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
