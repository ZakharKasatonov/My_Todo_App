import TodoItem from './TodoItem';
import {
  DndContext,
  closestCenter,
  useSensor,
  useSensors,
  PointerSensor,
  KeyboardSensor,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
const TodoItemList = ({
  todos,
  setDeleteID,
  handleToggleComplete,
  handleUpdateTodos,
  onReorder,
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 10,
      },
    })
  );
  const handleDragEnd = event => {
    const { active, over } = event;
    if (!over || active.id !== over.id) {
      onReorder(active.id, over?.id);
    }
  };
  const todoIds = todos.map(t => t.id);
  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext items={todoIds} strategy={verticalListSortingStrategy}>
        <ul className='flex flex-col'>
          {todos.map(item => (
            <TodoItem
              key={item.id}
              todo={item}
              handleDelete={() => setDeleteID(item.id)}
              onToggleComplete={handleToggleComplete}
              onUpdate={handleUpdateTodos}
            />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
};
export default TodoItemList;
