import { v4 as uuidv4 } from 'uuid';
import type { FormComponent, ComponentType, Option } from '../types';

export const generateId = (): string => uuidv4();

export const createDefaultComponent = (type: ComponentType): FormComponent => {
  const baseComponent: FormComponent = {
    id: generateId(),
    type,
    label: getDefaultLabel(type),
    required: false,
  };

  switch (type) {
    case 'text':
    case 'textarea':
      return { ...baseComponent, placeholder: '请输入...' };
    case 'number':
      return { ...baseComponent, placeholder: '请输入数字' };
    case 'radio':
    case 'checkbox':
    case 'select':
      return {
        ...baseComponent,
        options: [
          { id: generateId(), label: '选项1', value: 'option1' },
          { id: generateId(), label: '选项2', value: 'option2' },
        ],
      };
    case 'rating':
      return { ...baseComponent, ratingMax: 5 };
    case 'date':
      return { ...baseComponent };
    default:
      return baseComponent;
  }
};

const getDefaultLabel = (type: ComponentType): string => {
  const labels: Record<ComponentType, string> = {
    text: '单行文本',
    textarea: '多行文本',
    number: '数字输入',
    radio: '单选题',
    checkbox: '多选题',
    select: '下拉选择',
    date: '日期选择',
    rating: '评分',
  };
  return labels[type] || '未命名问题';
};

export const createOption = (label?: string, value?: string): Option => ({
  id: generateId(),
  label: label || `选项`,
  value: value || `option_${Date.now()}`,
});

export const arrayMove = <T>(arr: T[], from: number, to: number): T[] => {
  const newArray = [...arr];
  const [removed] = newArray.splice(from, 1);
  newArray.splice(to, 0, removed);
  return newArray;
};
