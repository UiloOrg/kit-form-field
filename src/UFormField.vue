<script setup lang="ts">
import { computed } from 'vue';

import type { Props, Slots } from './form-field.types';

const props = withDefaults(defineProps<Props>(), {
  label: '',
  hint: '',
  error: '',
  required: false,
});
defineSlots<Slots>();

const describedBy = computed(() => (props.id ? `${props.id}-message` : undefined));
const message = computed(() => props.error || props.hint);
</script>

<template>
  <div :id="id" class="u-form-field" :class="{ 'is-invalid': Boolean(error) }">
    <label v-if="label" class="u-form-field__label" :for="htmlFor">
      {{ label }}
      <span v-if="required" class="u-form-field__required" aria-hidden="true">*</span>
    </label>
    <div class="u-form-field__control" :aria-describedby="message ? describedBy : undefined">
      <slot />
    </div>
    <p
      v-if="message"
      :id="describedBy"
      class="u-form-field__message"
      :role="error ? 'alert' : undefined"
    >
      {{ message }}
    </p>
  </div>
</template>

<style scoped>
.u-form-field {
  display: grid;
  gap: var(--uilo-space-1);
  font-family: var(--uilo-font-sans);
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
