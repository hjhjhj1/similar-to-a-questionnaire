import React, { useEffect } from 'react';
import { Moon, Sun, X, Layers, Settings } from 'lucide-react';
import { useFormBuilder } from '../context/FormBuilderContext';

const Header: React.FC<{
  showLeftPanel: boolean;
  showRightPanel: boolean;
  onToggleLeftPanel: () => void;
  onToggleRightPanel: () => void;
}> = ({ showLeftPanel, showRightPanel, onToggleLeftPanel, onToggleRightPanel }) => {
  const { state, dispatch } = useFormBuilder();

  useEffect(() => {
    if (state.isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.isDarkMode]);

  return (
    <header className="h-14 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-4 flex-shrink-0">
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleLeftPanel}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400"
        >
          {showLeftPanel ? <X className="w-5 h-5" /> : <Layers className="w-5 h-5" />}
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-gray-800 dark:text-white hidden sm:block">
            表单构建器
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500 dark:text-gray-400 hidden md:block">
          {state.components.length} 个组件
        </span>

        <button
          onClick={onToggleRightPanel}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400"
        >
          {showRightPanel ? <X className="w-5 h-5" /> : <Settings className="w-5 h-5" />}
        </button>

        <button
          onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
          title={state.isDarkMode ? '切换到亮色模式' : '切换到暗色模式'}
        >
          {state.isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
};

export default Header;
