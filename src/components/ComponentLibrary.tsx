import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import {
  Type,
  AlignLeft,
  Hash,
  Circle,
  Square,
  ChevronDown,
  Calendar,
  Star,
} from 'lucide-react';
import type { ComponentType } from '../types';
import { COMPONENT_LIBRARY } from '../types';

interface DraggableLibraryItemProps {
  type: ComponentType;
  label: string;
  iconName: string;
}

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

const DraggableLibraryItem: React.FC<DraggableLibraryItemProps> = ({
  type,
  label,
  iconName,
}) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: `library-${type}`,
    data: {
      type,
      isFromLibrary: true,
    },
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  };

  const IconComponent = IconMap[iconName] || Type;

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 cursor-grab active:cursor-grabbing hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-md transition-all duration-200"
    >
      <IconComponent className="w-5 h-5 text-gray-600 dark:text-gray-400" />
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
    </div>
  );
};

const ComponentLibrary: React.FC = () => {
  return (
    <div className="w-64 min-w-64 bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 flex flex-col h-full">
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white">组件库</h2>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">拖拽组件到画布</p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-2">
          {COMPONENT_LIBRARY.map((item) => (
            <DraggableLibraryItem
              key={item.type}
              type={item.type}
              label={item.label}
              iconName={item.icon}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ComponentLibrary;
