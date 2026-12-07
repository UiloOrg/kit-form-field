<script setup lang="ts">
import { UInput } from '@uilo/kit-input';

import { UFormField } from '@uilo/kit-form-field';
</script>

<template>
  <div class="example-column">
    <section class="demo-item">
      <h3 class="demo-item__title">标签与提示</h3>
      <UFormField
        v-slot="{ describedBy }"
        label="应用 ID"
        label-suffix="："
        hint="小写字母、数字与点"
        html-for="app-id"
      >
        <UInput id="app-id" :aria-describedby="describedBy" placeholder="com.example.app" />
      </UFormField>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">必填字段</h3>
      <UFormField
        v-slot="{ describedBy, required }"
        label="邮箱"
        required
        required-mark="必填"
        html-for="email"
      >
        <UInput
          id="email"
          type="email"
          :required="required"
          :aria-describedby="describedBy"
          placeholder="dev@example.com"
        />
      </UFormField>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">错误状态</h3>
      <UFormField
        v-slot="{ describedBy, invalid }"
        label="回调地址"
        error="地址不合法"
        html-for="callback"
      >
        <UInput
          id="callback"
          :invalid="invalid"
          :aria-describedby="describedBy"
          model-value="ftp://"
        />
      </UFormField>
    </section>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-4);
  max-width: var(--uilo-size-420);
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
