import { useState, useEffect, useRef, useCallback } from 'react';
import CheckBoxButton from './CheckBoxButton';
import EditTodoForm from './EditTodoForm';
import TodoDisplay from './TodoDisplay';
import DeleteCompletedBtn from './DeleteBtn';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
export default function TodoItem({
  todo,
  handleDelete,
  onToggleComplete,
  onUpdate,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.name);
  const [editDeadLine, setEditDeadLine] = useState(todo.deadLine);
  const setEditRef = useRef(null);
  const handleToogleDone = () => {
    onToggleComplete(todo.id);
  };

  const handleSave = useCallback(() => {
    if (editText.trim()) {
      onUpdate(todo.id, editText, editDeadLine);
    }
    setIsEditing(false);
  }, [editText, editDeadLine, todo.id, onUpdate]);

  useEffect(() => {
    const handleClickOut = e => {
      if (setEditRef.current && !setEditRef.current.contains(e.target)) {
        handleSave();
      }
    };
    if (isEditing) {
      document.addEventListener('click', handleClickOut);
    }

    return () => document.removeEventListener('click', handleClickOut);
  }, [isEditing, handleSave]);

  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 1 : 'auto',
  };
  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      style={style}
      onDoubleClick={() => setIsEditing(true)}
      className='cursor-pointer group flex-end justify-between transition-shadow duration-300 flex border rounded-full shadow-sm 
      hover:shadow-md dark:hover:shadow-xs dark:hover:shadow-bg-light not-last:mb-4 items-center  text-text-light dark:text-text-dark p-2'
    >
      {isEditing ? (
        <EditTodoForm
          todo={todo}
          setEditRef={setEditRef}
          handleToogleDone={handleToogleDone}
          editText={editText}
          setEditText={setEditText}
          handleSave={handleSave}
          editDeadLine={editDeadLine}
          setEditDeadLine={setEditDeadLine}
        />
      ) : (
        <TodoDisplay todo={todo} handleToogleDone={handleToogleDone} />
      )}

      <DeleteCompletedBtn onDelete={() => handleDelete(todo.id)} />
    </div>
  );
}
