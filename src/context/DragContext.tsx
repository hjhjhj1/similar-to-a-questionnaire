import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  DndContext,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from '@dnd-kit/core';
import type { DragStartEvent, DragEndEvent, DragOverEvent } from '@dnd-kit/core';
import { sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { useFormBuilder } from './FormBuilderContext';
import type { ComponentType } from '../types';

interface DragContextType {
  activeId: string | null;
  setActiveId: (id: string | null) => void;
}

const DragContext = createContext<DragContextType | undefined>(undefined);

export const useDrag = (): DragContextType => {
  const context = useContext(DragContext);
  if (!context) {
    throw new Error('useDrag must be used within a DragProvider');
  }
  return context;
};

interface DragProviderProps {
  children: React.ReactNode;
}

export const DragProvider: React.FC<DragProviderProps> = ({ children }) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const { state, dispatch } = useFormBuilder();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragStart = useCallback((event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  }, []);

  const handleDragOver = useCallback(
    (event: DragOverEvent) => {
      const { active, over } = event;
      if (!over) return;

      const isFromLibrary = active.data.current?.isFromLibrary;
      if (isFromLibrary) return;

      const activeIdStr = active.id as string;
      const overIdStr = over.id as string;

      if (activeIdStr !== overIdStr) {
        const oldIndex = state.components.findIndex((c) => c.id === activeIdStr);
        const newIndex = state.components.findIndex((c) => c.id === overIdStr);

        if (oldIndex !== -1 && newIndex !== -1) {
          dispatch({
            type: 'REORDER_COMPONENTS',
            payload: { oldIndex, newIndex },
          });
        }
      }
    },
    [state.components, dispatch]
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      setActiveId(null);

      const isFromLibrary = active.data.current?.isFromLibrary;

      if (isFromLibrary) {
        const type = active.data.current?.type as ComponentType;
        dispatch({ type: 'ADD_COMPONENT', payload: type });
        return;
      }

      if (!over) return;

      const activeIdStr = active.id as string;
      const overIdStr = over.id as string;

      if (activeIdStr !== overIdStr) {
        const oldIndex = state.components.findIndex((c) => c.id === activeIdStr);
        const newIndex = state.components.findIndex((c) => c.id === overIdStr);

        if (oldIndex !== -1 && newIndex !== -1) {
          dispatch({
            type: 'REORDER_COMPONENTS',
            payload: { oldIndex, newIndex },
          });
        }
      }
    },
    [state.components, dispatch]
  );

  const activeComponent = activeId
    ? state.components.find((c) => c.id === activeId)
    : null;

  return (
    <DragContext.Provider value={{ activeId, setActiveId }}>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        {children}
        <DragOverlay>
          {activeComponent ? (
            <div className="opacity-90 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-4">
              <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                {activeComponent.label}
              </div>
            </div>
          ) : activeId?.startsWith('library-') ? (
            <div className="opacity-90 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-4">
              <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                拖拽添加组件...
              </div>
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </DragContext.Provider>
  );
};
