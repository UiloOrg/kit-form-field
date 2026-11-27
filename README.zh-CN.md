# UFormField 表单字段

[English](https://github.com/UiloOrg/kit-form-field/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

标签、提示、错误与控件的组合容器。

- 分类：表单
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-form-field](https://github.com/UiloOrg/kit-form-field)
- 文档：[uilo.dev/zh-CN/components/form-field](https://uilo.dev/zh-CN/components/form-field)

## 安装

```bash
pnpm add @uilo/kit-form-field
```

## 使用

```ts
import { UFormField } from '@uilo/kit-form-field';
```

## 示例

### 基础用法

```vue
<script setup lang="ts">
import { UInput } from '@uilo/kit-input';

import { UFormField } from '@uilo/kit-form-field';
</script>

<template>
  <div class="example-column">
    <section class="demo-item">
      <h3 class="demo-item__title">标签与提示</h3>
      <UFormField label="应用 ID" hint="小写字母、数字与点" html-for="app-id">
        <UInput id="app-id" placeholder="com.example.app" />
      </UFormField>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">必填字段</h3>
      <UFormField label="邮箱" required html-for="email">
        <UInput id="email" type="email" placeholder="dev@example.com" />
      </UFormField>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">错误状态</h3>
      <UFormField label="回调地址" error="地址不合法" html-for="callback">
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

### 标签、提示与错误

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
```

## API

### 属性

| 属性             | 类型                | 默认值  | 说明                       |
| ---------------- | ------------------- | ------- | -------------------------- |
| `label?`         | `string`            | `—`     | 标签文本。                 |
| `hint?`          | `string`            | `—`     | 辅助说明，错误为空时展示。 |
| `error?`         | `string`            | `—`     | 错误文本，优先于 hint。    |
| `required?`      | `boolean`           | `false` | 是否显示必填标记。         |
| `htmlFor?`       | `string`            | `—`     | 关联控件的 id。            |
| `id?`            | `string`            | `—`     | 字段容器 id。              |
| `labelPosition?` | `FormLabelPosition` | `—`     | 覆盖表单容器的标签位置。   |

### 插槽

| 插槽      | 参数 | 说明                                        |
| --------- | ---- | ------------------------------------------- |
| `default` | —    | 表单控件。                                  |
| `label`   | —    | 自定义标签内容，替代 label 文本。           |
| `message` | —    | 自定义提示/错误内容，替代 hint/error 文本。 |
