import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import { h } from 'vue';

import UFormField from '../src/UFormField.vue';

describe('UFormField', () => {
  it('渲染标签、必填标记与插槽', () => {
    const wrapper = mount(UFormField, {
      props: { label: '邮箱', required: true, htmlFor: 'email' },
      slots: { default: '<input id="email" />' },
    });
    expect(wrapper.text()).toContain('邮箱');
    expect(wrapper.find('.u-form-field__required').exists()).toBe(true);
    expect(wrapper.find('label').attributes('for')).toBe('email');
    expect(wrapper.find('#email').exists()).toBe(true);
  });

  it('错误优先于提示并使用 alert 语义', () => {
    const wrapper = mount(UFormField, { props: { hint: '提示', error: '必填' } });
    expect(wrapper.text()).toContain('必填');
    expect(wrapper.text()).not.toContain('提示');
    expect(wrapper.find('.u-form-field__message').attributes('role')).toBe('alert');
  });
});

describe('UFormField accessibility scope', () => {
  it('作用域提供 describedBy、labelledBy、required 与 invalid', () => {
    let scope:
      | {
          describedBy?: string;
          labelledBy?: string;
          invalid: boolean;
          required: boolean;
          disabled: boolean;
        }
      | undefined;
    const wrapper = mount(UFormField, {
      props: { label: '邮箱', hint: '请输入工作邮箱', required: true, htmlFor: 'email' },
      slots: {
        default: (slotScope: typeof scope) => {
          scope = slotScope;
          return h('input', { id: 'email' });
        },
      },
    });
    expect(scope?.required).toBe(true);
    expect(scope?.invalid).toBe(false);
    expect(scope?.disabled).toBe(false);
    expect(scope?.describedBy).toBe(wrapper.find('.u-form-field__message').attributes('id'));
    expect(scope?.labelledBy).toBe(wrapper.find('label').attributes('id'));
  });

  it('错误与禁用状态传入作用域并设置 alert', () => {
    let scope: { invalid: boolean; disabled: boolean } | undefined;
    const wrapper = mount(UFormField, {
      props: { label: '名称', error: '必填', disabled: true },
      slots: {
        default: (slotScope: typeof scope) => {
          scope = slotScope;
          return h('input');
        },
      },
    });
    expect(scope?.invalid).toBe(true);
    expect(scope?.disabled).toBe(true);
    expect(wrapper.classes()).toContain('is-invalid');
    expect(wrapper.classes()).toContain('is-disabled');
    expect(wrapper.find('.u-form-field__message').attributes('role')).toBe('alert');
  });

  it('支持标签后缀、自定义必填标记与无标签作用域', () => {
    let scope: { labelledBy?: string } | undefined;
    const wrapper = mount(UFormField, {
      props: { label: '名称', labelSuffix: '：', required: true, requiredMark: '必填' },
      slots: {
        default: (slotScope: typeof scope) => {
          scope = slotScope;
          return h('input');
        },
      },
    });
    expect(wrapper.find('.u-form-field__label').text()).toContain('名称：');
    expect(wrapper.find('.u-form-field__required').text()).toBe('必填');
    expect(scope?.labelledBy).toBeTruthy();

    let noLabelScope: { labelledBy?: string } | undefined;
    mount(UFormField, {
      slots: {
        default: (slotScope: typeof noLabelScope) => {
          noLabelScope = slotScope;
          return h('input');
        },
      },
    });
    expect(noLabelScope?.labelledBy).toBeUndefined();
  });

  it('字段级标签宽度与对齐覆盖表单上下文', () => {
    const wrapper = mount(UFormField, {
      props: { label: '名称', labelPosition: 'left', labelAlign: 'left', labelWidth: 160 },
      slots: { default: () => h('input') },
    });
    expect(wrapper.classes()).toContain('u-form-field--left');
    expect(wrapper.classes()).toContain('u-form-field--label-left');
    expect(wrapper.attributes('style')).toContain(
      '--uilo-form-label-width: calc(160 * var(--uilo-unit))',
    );
  });
});
