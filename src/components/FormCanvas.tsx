import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Plus } from 'lucide-react';
import SortableFormComponent from './SortableFormComponent';
import { useFormBuilder } from '../context/FormBuilderContext';
import type { ComponentType } from '../types';

const FormCanvas: React.FC = () => {
  const { state, dispatch } = useFormBuilder();

  const handleCanvasClick = () => {
    dispatch({ type: 'SELECT_COMPONENT', payload: null });
  };

  const handleAddComponent = (type: ComponentType) => {
    dispatch({ type: 'ADD_COMPONENT', payload: type });
  };

  const componentIds = state.components.map((c) => c.id);

  return (
    <div
      className="flex-1 overflow-y-auto bg-gray-100 dark:bg-gray-950 p-4 md:p-6"
      onClick={handleCanvasClick}
    >
      <div className="max-w-2xl mx-auto" style={{ minWidth: '375px' }}>
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 min-h-[600px]">
          <div className="p-6 border-b border-gray-200 dark:border-gray-800">
            <h1 className="text-xl font-semibold text-gray-800 dark:text-white">
              表单构建器
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              从左侧拖拽组件或点击下方按钮添加
            </p>
          </div>

          <div className="p-6">
            {state.components.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-gray-400 dark:text-gray-500">
                <Plus className="w-12 h-12 mb-4" />
                <p className="text-lg font-medium">暂无组件</p>
                <p className="text-sm mt-1">从左侧拖拽组件到这里</p>
                <div className="flex flex-wrap gap-2 mt-6">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddComponent('text');
                    }}
                    className="px-3 py-1.5 text-sm bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                  >
                    添加文本
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddComponent('radio');
                    }}
                    className="px-3 py-1.5 text-sm bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors"
                  >
                    添加单选
                  </button>
                </div>
              </div>
            ) : (
              <SortableContext
                items={componentIds}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-6">
                  {state.components.map((component, index) => (
                    <SortableFormComponent
                      key={component.id}
                      component={component}
                      index={index}
                    />
                  ))}
                </div>
              </SortableContext>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormCanvas;
