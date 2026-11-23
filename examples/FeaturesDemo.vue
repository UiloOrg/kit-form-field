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
          自定义标签
          <UIcon name="info" size="sm" aria-label="说明" />
        </span>
      </template>
      <UInput id="custom-label" placeholder="标签可包含图标与自定义内容" />
    </UFormField>
    <UFormField label="发布说明" hint="支持 Markdown，最多 500 字">
      <UTextarea v-model="description" :rows="3" placeholder="本次更新内容" />
    </UFormField>
    <UFormField label="应用名" required error="名称已被占用" html-for="field-name">
      <UInput id="field-name" v-model="name" invalid />
    </UFormField>
    <UFormField label="回调地址">
      <template #message>
        <span class="field-message">
          <UIcon name="warning" size="sm" aria-hidden="true" />
          必须使用 HTTPS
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
