export type ComponentType = 
  | 'text'
  | 'textarea'
  | 'number'
  | 'radio'
  | 'checkbox'
  | 'select'
  | 'date'
  | 'rating';

export interface Option {
  id: string;
  label: string;
  value: string;
}

export interface ConditionalLogic {
  triggerQuestionId: string;
  triggerOptionValue: string;
  action: 'show' | 'hide';
}

export interface FormComponent {
  id: string;
  type: ComponentType;
  label: string;
  placeholder?: string;
  required: boolean;
  options?: Option[];
  ratingMax?: number;
  conditionalLogic?: ConditionalLogic;
}

export interface DraggableComponent {
  type: ComponentType;
  label: string;
  icon: string;
}

export const COMPONENT_LIBRARY: DraggableComponent[] = [
  { type: 'text', label: '单行文本', icon: 'Type' },
  { type: 'textarea', label: '多行文本', icon: 'AlignLeft' },
  { type: 'number', label: '数字', icon: 'Hash' },
  { type: 'radio', label: '单选', icon: 'Circle' },
  { type: 'checkbox', label: '多选', icon: 'Square' },
  { type: 'select', label: '下拉选择', icon: 'ChevronDown' },
  { type: 'date', label: '日期', icon: 'Calendar' },
  { type: 'rating', label: '评分', icon: 'Star' },
];
