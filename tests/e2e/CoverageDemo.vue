<script setup lang="ts">
import { UFormField } from '@uilo/kit-form-field';
</script>

<template>
  <section id="coverage-form-field">
    <UFormField
      id="coverage-form-field-numeric"
      label="数值宽度"
      label-position="left"
      :label-width="120"
      html-for="coverage-field-numeric"
    >
      <input id="coverage-field-numeric" />
    </UFormField>
    <UFormField
      id="coverage-form-field-string"
      label="字符串宽度"
      label-position="left"
      label-width="160px"
      html-for="coverage-field-string"
    >
      <input id="coverage-field-string" />
    </UFormField>
  </section>
</template>
