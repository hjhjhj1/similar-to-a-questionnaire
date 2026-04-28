import React, { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { FormComponent } from '../types';
import { createDefaultComponent, arrayMove, generateId } from '../utils';

interface FormBuilderState {
  components: FormComponent[];
  selectedComponentId: string | null;
  isDarkMode: boolean;
}

type FormBuilderAction =
  | { type: 'ADD_COMPONENT'; payload: FormComponent['type'] }
  | { type: 'REMOVE_COMPONENT'; payload: string }
  | { type: 'DUPLICATE_COMPONENT'; payload: string }
  | { type: 'SELECT_COMPONENT'; payload: string | null }
  | { type: 'UPDATE_COMPONENT'; payload: { id: string; updates: Partial<FormComponent> } }
  | { type: 'REORDER_COMPONENTS'; payload: { oldIndex: number; newIndex: number } }
  | { type: 'TOGGLE_DARK_MODE' };

const initialState: FormBuilderState = {
  components: [],
  selectedComponentId: null,
  isDarkMode: false,
};

const formBuilderReducer = (
  state: FormBuilderState,
  action: FormBuilderAction
): FormBuilderState => {
  switch (action.type) {
    case 'ADD_COMPONENT': {
      const newComponent = createDefaultComponent(action.payload);
      return {
        ...state,
        components: [...state.components, newComponent],
        selectedComponentId: newComponent.id,
      };
    }
    case 'REMOVE_COMPONENT': {
      const newComponents = state.components.filter((c) => c.id !== action.payload);
      return {
        ...state,
        components: newComponents,
        selectedComponentId:
          state.selectedComponentId === action.payload
            ? newComponents.length > 0
              ? newComponents[0].id
              : null
            : state.selectedComponentId,
      };
    }
    case 'DUPLICATE_COMPONENT': {
      const componentToDuplicate = state.components.find((c) => c.id === action.payload);
      if (!componentToDuplicate) return state;
      
      const duplicatedComponent: FormComponent = {
        ...JSON.parse(JSON.stringify(componentToDuplicate)),
        id: generateId(),
        label: `${componentToDuplicate.label} (副本)`,
      };
      
      const insertIndex = state.components.findIndex((c) => c.id === action.payload) + 1;
      const newComponents = [
        ...state.components.slice(0, insertIndex),
        duplicatedComponent,
        ...state.components.slice(insertIndex),
      ];
      
      return {
        ...state,
        components: newComponents,
        selectedComponentId: duplicatedComponent.id,
      };
    }
    case 'SELECT_COMPONENT':
      return {
        ...state,
        selectedComponentId: action.payload,
      };
    case 'UPDATE_COMPONENT': {
      return {
        ...state,
        components: state.components.map((c) =>
          c.id === action.payload.id ? { ...c, ...action.payload.updates } : c
        ),
      };
    }
    case 'REORDER_COMPONENTS': {
      const { oldIndex, newIndex } = action.payload;
      return {
        ...state,
        components: arrayMove(state.components, oldIndex, newIndex),
      };
    }
    case 'TOGGLE_DARK_MODE':
      return {
        ...state,
        isDarkMode: !state.isDarkMode,
      };
    default:
      return state;
  }
};

interface FormBuilderContextType {
  state: FormBuilderState;
  dispatch: React.Dispatch<FormBuilderAction>;
}

const FormBuilderContext = createContext<FormBuilderContextType | undefined>(undefined);

export const FormBuilderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(formBuilderReducer, initialState);

  return (
    <FormBuilderContext.Provider value={{ state, dispatch }}>
      {children}
    </FormBuilderContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useFormBuilder = (): FormBuilderContextType => {
  const context = useContext(FormBuilderContext);
  if (!context) {
    throw new Error('useFormBuilder must be used within a FormBuilderProvider');
  }
  return context;
};
