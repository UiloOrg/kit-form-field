import type { Props as UFormFieldProps, Slots as UFormFieldSlots } from './UFormField.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UFormField?: UiloComponentDefault<UFormFieldProps, object, UFormFieldSlots>;
  }
}
