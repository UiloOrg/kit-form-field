<script lang="ts">
import type { FormLabelPosition } from '@uilo/kit-config';

/** 表单字段属性。 */
export interface Props {
  /** 标签文本。 */
  label?: string;
  /** 辅助说明，错误为空时展示。 */
  hint?: string;
  /** 错误文本，优先于 hint。 */
  error?: string;
  /**
   * 是否显示必填标记。
   * @default false
   */
  required?: boolean;
  /** 关联控件的 id。 */
  htmlFor?: string;
  /** 字段容器 id。 */
  id?: string;
  /** 覆盖表单容器的标签位置。 */
  labelPosition?: FormLabelPosition;
}

/** 表单字段插槽。 */
export interface Slots {
  /** 表单控件。 */
  default: () => unknown;
  /** 自定义标签内容，替代 label 文本。 */
  label?: () => unknown;
  /** 自定义提示/错误内容，替代 hint/error 文本。 */
  message?: () => unknown;
}
</script>

<script setup lang="ts">
import { FORM_CONTEXT_KEY } from '@uilo/kit-config';
import { computed, inject, useSlots } from 'vue';

const props = withDefaults(defineProps<Props>(), {
  label: '',
  hint: '',
  error: '',
  required: false,
});
defineSlots<Slots>();
const slots = useSlots();
const form = inject(FORM_CONTEXT_KEY, null);
const position = computed(() => props.labelPosition ?? form?.labelPosition ?? 'top');
const labelAlign = computed(() => form?.labelAlign ?? 'right');
const fieldStyle = computed(() => {
  const width = form?.labelWidth;
  if (width === undefined) return undefined;
  return {
    '--uilo-form-label-width': typeof width === 'number' ? `${width}px` : width,
  };
});

const describedBy = computed(() => (props.id ? `${props.id}-message` : undefined));
const message = computed(() => props.error || props.hint);
</script>

<template>
  <div
    :id="id"
    class="u-form-field"
    :class="[
      `u-form-field--${position}`,
      `u-form-field--label-${labelAlign}`,
      { 'is-invalid': Boolean(error) },
    ]"
    :style="fieldStyle"
  >
    <label v-if="label || slots.label" class="u-form-field__label" :for="htmlFor">
      <slot name="label">{{ label }}</slot>
      <span v-if="required" class="u-form-field__required" aria-hidden="true">*</span>
    </label>
    <div class="u-form-field__control" :aria-describedby="message ? describedBy : undefined">
      <slot />
    </div>
    <p
      v-if="message || slots.message"
      :id="describedBy"
      class="u-form-field__message"
      :role="error ? 'alert' : undefined"
    >
      <slot name="message">{{ message }}</slot>
    </p>
  </div>
</template>

<style scoped>
.u-form-field {
  display: grid;
  gap: var(--uilo-space-1);
  font-family: var(--uilo-font-sans);
}

.u-form-field--left {
  grid-template-columns: var(--uilo-form-label-width, auto) minmax(0, 1fr);
  align-items: start;
  column-gap: var(--uilo-space-3);
}

.u-form-field--left .u-form-field__label {
  padding-top: var(--uilo-space-1);
}

.u-form-field--left.u-form-field--label-right .u-form-field__label {
  text-align: right;
}

.u-form-field--left .u-form-field__message {
  grid-column: 2;
}

.u-form-field--inline {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}

.u-form-field--inline .u-form-field__label {
  white-space: nowrap;
}

.u-form-field--inline .u-form-field__message {
  flex-basis: 100%;
}

.u-form-field__label {
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
  line-height: var(--uilo-line-height-tight);
}

.u-form-field__required {
  color: var(--uilo-color-state-danger);
}

.u-form-field__control {
  min-width: 0;
}

.u-form-field__message {
  margin: 0;
  color: var(--uilo-color-text-muted);
  font-size: var(--uilo-font-size-12);
  line-height: var(--uilo-line-height-body);
}

.u-form-field.is-invalid .u-form-field__message {
  color: var(--uilo-color-state-danger);
}
</style>
