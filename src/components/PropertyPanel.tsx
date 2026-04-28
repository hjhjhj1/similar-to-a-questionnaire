import React from 'react';
import { Trash2, Plus, GripVertical, EyeOff } from 'lucide-react';
import { useFormBuilder } from '../context/FormBuilderContext';
import type { FormComponent, Option } from '../types';
import { createOption } from '../utils';

interface InputFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const InputField: React.FC<InputFieldProps> = ({ label, value, onChange, placeholder }) => (
  <div className="space-y-1.5">
    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
      {label}
    </label>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
  </div>
);

interface ToggleFieldProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

const ToggleField: React.FC<ToggleFieldProps> = ({ label, checked, onChange }) => (
  <label className="flex items-center justify-between cursor-pointer">
    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
      {label}
    </span>
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 ${
        checked ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${
          checked ? 'translate-x-4' : 'translate-x-0.5'
        }`}
      />
    </button>
  </label>
);

interface NumberFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

const NumberField: React.FC<NumberFieldProps> = ({ label, value, onChange, min = 1, max = 10 }) => (
  <div className="space-y-1.5">
    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
      {label}
    </label>
    <input
      type="number"
      value={value}
      onChange={(e) => {
        const num = parseInt(e.target.value, 10);
        if (!isNaN(num)) {
          onChange(Math.min(Math.max(num, min), max));
        }
      }}
      min={min}
      max={max}
      className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
  </div>
);

interface OptionsFieldProps {
  options: Option[];
  onChange: (options: Option[]) => void;
}

const OptionsField: React.FC<OptionsFieldProps> = ({ options, onChange }) => {
  const handleAddOption = () => {
    const newOption = createOption(`选项${options.length + 1}`);
    onChange([...options, newOption]);
  };

  const handleRemoveOption = (optionId: string) => {
    if (options.length <= 1) return;
    onChange(options.filter((opt) => opt.id !== optionId));
  };

  const handleUpdateOption = (optionId: string, field: 'label' | 'value', value: string) => {
    onChange(
      options.map((opt) =>
        opt.id === optionId ? { ...opt, [field]: value } : opt
      )
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          选项列表
        </label>
        <button
          onClick={handleAddOption}
          className="inline-flex items-center gap-1 px-2 py-1 text-xs text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 rounded-md transition-colors"
        >
          <Plus className="w-3 h-3" />
          添加选项
        </button>
      </div>

      <div className="space-y-2">
        {options.map((option, index) => (
          <div
            key={option.id}
            className="flex items-center gap-2 p-2 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
          >
            <GripVertical className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0 w-6">
              {index + 1}.
            </span>
            <input
              type="text"
              value={option.label}
              onChange={(e) => handleUpdateOption(option.id, 'label', e.target.value)}
              className="flex-1 px-2 py-1 text-sm bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="选项标签"
            />
            <button
              onClick={() => handleRemoveOption(option.id)}
              disabled={options.length <= 1}
              className="p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

interface ConditionalLogicSectionProps {
  component: FormComponent;
  allComponents: FormComponent[];
  onChange: (updates: Partial<FormComponent>) => void;
}

const ConditionalLogicSection: React.FC<ConditionalLogicSectionProps> = ({
  component,
  allComponents,
  onChange,
}) => {
  const [isEnabled, setIsEnabled] = React.useState(!!component.conditionalLogic);

  const availableComponents = allComponents.filter(
    (c) => c.id !== component.id && ['radio', 'select'].includes(c.type)
  );

  const handleToggle = () => {
    const newEnabled = !isEnabled;
    setIsEnabled(newEnabled);
    if (!newEnabled) {
      onChange({ conditionalLogic: undefined });
    } else if (availableComponents.length > 0) {
      const firstComponent = availableComponents[0];
      const firstOption = firstComponent.options?.[0];
      onChange({
        conditionalLogic: {
          triggerQuestionId: firstComponent.id,
          triggerOptionValue: firstOption?.value || '',
          action: 'show',
        },
      });
    }
  };

  const triggerComponent = component.conditionalLogic
    ? allComponents.find((c) => c.id === component.conditionalLogic?.triggerQuestionId)
    : null;

  return (
    <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
          条件显示
        </span>
        <button
          onClick={handleToggle}
          className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-200 ${
            isEnabled ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${
              isEnabled ? 'translate-x-4' : 'translate-x-0.5'
            }`}
          />
        </button>
      </div>

      {isEnabled && (
        <div className="space-y-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
          {availableComponents.length === 0 ? (
            <p className="text-xs text-gray-500 dark:text-gray-400">
              没有可用的触发问题。请先添加单选或下拉组件。
            </p>
          ) : (
            <>
              <div className="space-y-1.5">
                <label className="text-xs text-gray-600 dark:text-gray-400">
                  当问题
                </label>
                <select
                  value={component.conditionalLogic?.triggerQuestionId || ''}
                  onChange={(e) => {
                    const triggerComponent = availableComponents.find(
                      (c) => c.id === e.target.value
                    );
                    const firstOption = triggerComponent?.options?.[0];
                    onChange({
                      conditionalLogic: {
                        ...component.conditionalLogic!,
                        triggerQuestionId: e.target.value,
                        triggerOptionValue: firstOption?.value || '',
                      },
                    });
                  }}
                  className="w-full px-2 py-1.5 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  {availableComponents.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-gray-600 dark:text-gray-400">
                  选择
                </label>
                <select
                  value={component.conditionalLogic?.triggerOptionValue || ''}
                  onChange={(e) => {
                    onChange({
                      conditionalLogic: {
                        ...component.conditionalLogic!,
                        triggerOptionValue: e.target.value,
                      },
                    });
                  }}
                  className="w-full px-2 py-1.5 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  {triggerComponent?.options?.map((opt) => (
                    <option key={opt.id} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-gray-600 dark:text-gray-400">
                  时
                </label>
                <select
                  value={component.conditionalLogic?.action || 'show'}
                  onChange={(e) => {
                    onChange({
                      conditionalLogic: {
                        ...component.conditionalLogic!,
                        action: e.target.value as 'show' | 'hide',
                      },
                    });
                  }}
                  className="w-full px-2 py-1.5 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="show">显示此问题</option>
                  <option value="hide">隐藏此问题</option>
                </select>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

const PropertyPanel: React.FC = () => {
  const { state, dispatch } = useFormBuilder();

  const selectedComponent = state.components.find(
    (c) => c.id === state.selectedComponentId
  );

  const handleUpdate = (updates: Partial<FormComponent>) => {
    if (!selectedComponent) return;
    dispatch({
      type: 'UPDATE_COMPONENT',
      payload: { id: selectedComponent.id, updates },
    });
  };

  if (!selectedComponent) {
    return (
      <div className="w-72 min-w-72 bg-gray-50 dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 flex flex-col h-full">
        <div className="p-4 border-b border-gray-200 dark:border-gray-800">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
            属性面板
          </h2>
        </div>
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center text-gray-400 dark:text-gray-500">
            <EyeOff className="w-10 h-10 mx-auto mb-2" />
            <p className="text-sm">选择一个组件</p>
            <p className="text-xs mt-1">查看和编辑属性</p>
          </div>
        </div>
      </div>
    );
  }

  const typeLabels: Record<string, string> = {
    text: '单行文本',
    textarea: '多行文本',
    number: '数字',
    radio: '单选',
    checkbox: '多选',
    select: '下拉选择',
    date: '日期',
    rating: '评分',
  };

  return (
    <div className="w-72 min-w-72 bg-gray-50 dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800 flex flex-col h-full">
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
          属性面板
        </h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          {typeLabels[selectedComponent.type] || '组件'}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">
          <InputField
            label="问题标签"
            value={selectedComponent.label}
            onChange={(value) => handleUpdate({ label: value })}
            placeholder="输入问题标签"
          />

          {['text', 'textarea', 'number', 'select'].includes(selectedComponent.type) && (
            <InputField
              label="占位符"
              value={selectedComponent.placeholder || ''}
              onChange={(value) => handleUpdate({ placeholder: value })}
              placeholder="输入占位符"
            />
          )}

          <ToggleField
            label="是否必填"
            checked={selectedComponent.required}
            onChange={(checked) => handleUpdate({ required: checked })}
          />

          {['radio', 'checkbox', 'select'].includes(selectedComponent.type) &&
            selectedComponent.options && (
              <OptionsField
                options={selectedComponent.options}
                onChange={(options) => handleUpdate({ options })}
              />
            )}

          {selectedComponent.type === 'rating' && (
            <NumberField
              label="最大星数"
              value={selectedComponent.ratingMax || 5}
              onChange={(value) => handleUpdate({ ratingMax: value })}
              min={1}
              max={10}
            />
          )}

          <ConditionalLogicSection
            component={selectedComponent}
            allComponents={state.components}
            onChange={handleUpdate}
          />
        </div>
      </div>
    </div>
  );
};

export default PropertyPanel;
