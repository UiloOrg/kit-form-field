<script lang="ts">
import type { FormLabelAlign, FormLabelPosition } from '@uilo/kit-config';

/** 表单字段属性。 */
export interface Props {
  /** 标签文本。 */
  label?: string;
  /**
   * 标签后缀，例如冒号。
   * @en Suffix appended to the label, e.g. a colon.
   */
  labelSuffix?: string;
  /** 辅助说明，错误为空时展示。 */
  hint?: string;
  /** 错误文本，优先于 hint。 */
  error?: string;
  /**
   * 是否显示必填标记。
   * @default false
   */
  required?: boolean;
  /**
   * 必填标记文本。
   * @default '*'
   * @en Text of the required marker.
   */
  requiredMark?: string;
  /** 关联控件的 id。 */
  htmlFor?: string;
  /** 字段容器 id；未传时自动生成。 */
  id?: string;
  /** 覆盖表单容器的标签位置。 */
  labelPosition?: FormLabelPosition;
  /**
   * 覆盖表单容器的标签对齐。
   * @en Overrides the form label alignment.
   */
  labelAlign?: FormLabelAlign;
  /**
   * 覆盖表单容器的标签宽度。
   * @en Overrides the form label width.
   */
  labelWidth?: string | number;
  /**
   * 是否禁用字段外观。
   * @default false
   * @en Whether the field looks disabled.
   */
  disabled?: boolean;
}

/** 表单字段插槽。 */
export interface Slots {
  /**
   * 表单控件；作用域提供可访问性关联值。
   * @en Form control; scope exposes accessibility association values.
   */
  default: (scope: {
    describedBy?: string;
    labelledBy?: string;
    invalid: boolean;
    required: boolean;
    disabled: boolean;
  }) => unknown;
  /** 自定义标签内容，替代 label 文本。 */
  label?: () => unknown;
  /** 自定义提示/错误内容，替代 hint/error 文本。 */
  message?: () => unknown;
}
</script>

<script setup lang="ts">
import { FORM_CONTEXT_KEY, useComponentProps } from '@uilo/kit-config';
import { px } from '@uilo/kit-unit';
import { computed, inject, useId, useSlots } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  label: '',
  labelSuffix: '',
  hint: '',
  error: '',
  required: false,
  requiredMark: '*',
  htmlFor: '',
  id: undefined,
  labelPosition: undefined,
  labelAlign: undefined,
  labelWidth: undefined,
  disabled: false,
});
const props = useComponentProps('UFormField', rawProps);
defineSlots<Slots>();
const slots = useSlots();
const uid = useId();
const form = inject(FORM_CONTEXT_KEY, null);
const fieldId = computed(() => props.id ?? `u-form-field-${uid}`);
const labelId = computed(() => `${fieldId.value}-label`);
const messageId = computed(() => `${fieldId.value}-message`);
const position = computed(() => props.labelPosition ?? form?.labelPosition ?? 'top');
const resolvedLabelAlign = computed(() => props.labelAlign ?? form?.labelAlign ?? 'right');
const fieldStyle = computed(() => {
  const width = props.labelWidth ?? form?.labelWidth;
  if (width === undefined) return undefined;
  return {
    '--uilo-form-label-width': typeof width === 'number' ? px(width) : width,
  };
});

const message = computed(() => props.error || props.hint);
const invalid = computed(() => Boolean(props.error));
</script>

<template>
  <div
    :id="fieldId"
    class="u-form-field"
    :class="[
      `u-form-field--${position}`,
      `u-form-field--label-${resolvedLabelAlign}`,
      { 'is-invalid': invalid, 'is-disabled': disabled },
    ]"
    :style="fieldStyle"
  >
    <label
      v-if="label || slots.label"
      :id="labelId"
      class="u-form-field__label"
      :for="htmlFor || undefined"
    >
      <slot name="label">{{ label }}</slot
      >{{ labelSuffix
      }}<span v-if="required" class="u-form-field__required" aria-hidden="true">{{
        requiredMark
      }}</span>
    </label>
    <div class="u-form-field__control">
      <slot
        :described-by="message ? messageId : undefined"
        :labelled-by="label || slots.label ? labelId : undefined"
        :invalid="invalid"
        :required="required"
        :disabled="disabled"
      />
    </div>
    <p
      v-if="message || slots.message"
      :id="messageId"
      class="u-form-field__message"
      :role="invalid ? 'alert' : undefined"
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

.u-form-field.is-disabled .u-form-field__label {
  color: var(--uilo-color-text-muted);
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
