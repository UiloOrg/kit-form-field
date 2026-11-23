# UFormField 表单字段

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

标签、提示、错误与控件的组合容器。

- 分类：表单
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-form-field](https://github.com/UiloOrg/kit-form-field)

## 安装

```bash
pnpm add @uilo/kit-form-field
```

## 使用

```vue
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
```

## 示例

- `BasicDemo.vue`：基础用法
- `FeaturesDemo.vue`：FeaturesDemo

## API

### 属性

| 属性        | 类型      | 默认值  | 说明                       |
| ----------- | --------- | ------- | -------------------------- |
| `label?`    | `string`  | `—`     | 标签文本。                 |
| `hint?`     | `string`  | `—`     | 辅助说明，错误为空时展示。 |
| `error?`    | `string`  | `—`     | 错误文本，优先于 hint。    |
| `required?` | `boolean` | `false` | 是否显示必填标记。         |
| `htmlFor?`  | `string`  | `—`     | 关联控件的 id。            |
| `id?`       | `string`  | `—`     | 字段容器 id。              |

### 插槽

| 插槽      | 说明                                        |
| --------- | ------------------------------------------- |
| `default` | 表单控件。                                  |
| `label`   | 自定义标签内容，替代 label 文本。           |
| `message` | 自定义提示/错误内容，替代 hint/error 文本。 |
