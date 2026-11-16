<script setup lang="ts">
import { UInput } from '@uilo/kit-input';

import { UFormField } from '@uilo/kit-form-field';
</script>

<template>
  <UFormField label="应用名称" hint="用于显示">
    <UInput model-value="Uilo" />
  </UFormField>
</template>
