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
}

/** 表单字段插槽。 */
export interface Slots {
  /** 表单控件。 */
  default: () => unknown;
}
