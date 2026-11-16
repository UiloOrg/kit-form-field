<script setup lang="ts">
import { UInput } from '@uilo/kit-input';

import { UFormField } from '@uilo/kit-form-field';
</script>

<template>
  <UFormField label="App name" hint="Shown in the list">
    <UInput model-value="Uilo" />
  </UFormField>
</template>
