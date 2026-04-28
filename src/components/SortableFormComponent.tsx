import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import FormComponentItem from './FormComponentItem';
import { useFormBuilder } from '../context/FormBuilderContext';
import type { FormComponent } from '../types';

interface SortableFormComponentProps {
  component: FormComponent;
  index: number;
}

const SortableFormComponent: React.FC<SortableFormComponentProps> = ({ component, index }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: component.id });

  const { state, dispatch } = useFormBuilder();
  const isSelected = state.selectedComponentId === component.id;

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const handleSelect = () => {
    dispatch({ type: 'SELECT_COMPONENT', payload: component.id });
  };

  const handleDelete = () => {
    dispatch({ type: 'REMOVE_COMPONENT', payload: component.id });
  };

  const handleDuplicate = () => {
    dispatch({ type: 'DUPLICATE_COMPONENT', payload: component.id });
  };

  return (
    <div style={style}>
      <FormComponentItem
        component={component}
        index={index}
        isSelected={isSelected}
        isDragging={isDragging}
        listeners={listeners}
        attributes={attributes}
        setNodeRef={setNodeRef}
        onSelect={handleSelect}
        onDelete={handleDelete}
        onDuplicate={handleDuplicate}
      />
    </div>
  );
};

export default SortableFormComponent;
