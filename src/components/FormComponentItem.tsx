import {
  Type,
  AlignLeft,
  Hash,
  Circle,
  Square,
  ChevronDown,
  Calendar,
  Star,
  GripVertical,
  Trash2,
  Copy,
} from 'lucide-react';
import type { FormComponent } from '../types';
import type { DraggableAttributes } from '@dnd-kit/core';
import type { SyntheticListenerMap } from '@dnd-kit/core/dist/hooks/utilities';

const IconMap: Record<string, React.FC<{ className?: string; size?: number }>> = {
  Type,
  AlignLeft,
  Hash,
  Circle,
  Square,
  ChevronDown,
  Calendar,
  Star,
};

interface FormPreviewProps {
  component: FormComponent;
}

const FormPreview: React.FC<FormPreviewProps> = ({ component }) => {
  const { type, label, placeholder, options, ratingMax, required } = component;

  const renderInput = () => {
    switch (type) {
      case 'text':
        return (
          <input
            type="text"
            placeholder={placeholder}
            disabled
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-sm"
          />
        );
      case 'textarea':
        return (
          <textarea
            placeholder={placeholder}
            disabled
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-sm resize-none"
          />
        );
      case 'number':
        return (
          <input
            type="number"
            placeholder={placeholder}
            disabled
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-sm"
          />
        );
      case 'radio':
        return (
          <div className="space-y-2">
            {options?.map((option) => (
              <label key={option.id} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name={`radio-${component.id}`}
                  disabled
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-sm text-gray-600 dark:text-gray-400">{option.label}</span>
              </label>
            ))}
          </div>
        );
      case 'checkbox':
        return (
          <div className="space-y-2">
            {options?.map((option) => (
              <label key={option.id} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" disabled className="w-4 h-4 text-blue-600 rounded" />
                <span className="text-sm text-gray-600 dark:text-gray-400">{option.label}</span>
              </label>
            ))}
          </div>
        );
      case 'select':
        return (
          <select
            disabled
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-sm"
          >
            <option value="">{placeholder || '请选择...'}</option>
            {options?.map((option) => (
              <option key={option.id} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );
      case 'date':
        return (
          <input
            type="date"
            disabled
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-500 dark:text-gray-400 text-sm"
          />
        );
      case 'rating':
        return (
          <div className="flex gap-1">
            {Array.from({ length: ratingMax || 5 }, (_, i) => (
              <Star
                key={i}
                className="w-6 h-6 text-gray-300 dark:text-gray-600 fill-gray-100 dark:fill-gray-800"
              />
            ))}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
        {required && <span className="text-red-500 text-sm">*</span>}
      </div>
      {renderInput()}
    </div>
  );
};

interface FormComponentItemProps {
  component: FormComponent;
  index: number;
  isSelected: boolean;
  isDragging: boolean;
  listeners: SyntheticListenerMap | undefined;
  attributes: DraggableAttributes;
  setNodeRef: (node: HTMLElement | null) => void;
  onSelect: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
}

const FormComponentItem: React.FC<FormComponentItemProps> = ({
  component,
  index,
  isSelected,
  isDragging,
  listeners,
  attributes,
  setNodeRef,
  onSelect,
  onDelete,
  onDuplicate,
}) => {
  const iconName = {
    text: 'Type',
    textarea: 'AlignLeft',
    number: 'Hash',
    radio: 'Circle',
    checkbox: 'Square',
    select: 'ChevronDown',
    date: 'Calendar',
    rating: 'Star',
  }[component.type] as string;

  const IconComponent = IconMap[iconName] || Type;

  return (
    <div
      ref={setNodeRef}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      className={`relative p-4 rounded-lg border-2 transition-all duration-200 ${
        isDragging ? 'opacity-50' : ''
      } ${
        isSelected
          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-400'
          : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600'
      }`}
    >
      <div className="absolute -top-3 left-3">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 text-xs rounded-full">
          <IconComponent className="w-3 h-3" />
          {index + 1}
        </span>
      </div>

      <div className="flex items-start gap-2">
        <div
          {...attributes}
          {...listeners}
          className="mt-1 cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
        >
          <GripVertical className="w-5 h-5" />
        </div>

        <div className="flex-1 pt-2">
          <FormPreview component={component} />
        </div>

        <div className="flex gap-1 pt-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDuplicate();
            }}
            className="p-1.5 rounded-md text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors"
            title="复制"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-1.5 rounded-md text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors"
            title="删除"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {component.conditionalLogic && (
        <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
          <span className="text-xs text-amber-600 dark:text-amber-400 flex items-center gap-1">
            <Circle className="w-3 h-3" />
            条件显示
          </span>
        </div>
      )}
    </div>
  );
};

export default FormComponentItem;
