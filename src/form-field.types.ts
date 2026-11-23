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
