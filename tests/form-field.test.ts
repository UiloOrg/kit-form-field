import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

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
