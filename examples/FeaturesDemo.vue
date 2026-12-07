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
          placeholder="标签可包含图标与自定义内容"
        />
      </template>
      <template #label>
        <span class="field-label">
          自定义标签
          <UIcon name="info" size="sm" aria-label="说明" />
        </span>
      </template>
    </UFormField>
    <UFormField v-slot="{ describedBy }" label="发布说明" hint="支持 Markdown，最多 500 字">
      <UTextarea
        v-model="description"
        :rows="3"
        :aria-describedby="describedBy"
        placeholder="本次更新内容"
      />
    </UFormField>
    <UFormField
      v-slot="{ describedBy, invalid, required }"
      label="应用名"
      required
      error="名称已被占用"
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
    <UFormField label="回调地址">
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
          必须使用 HTTPS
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
