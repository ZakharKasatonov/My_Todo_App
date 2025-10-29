import { useState } from 'react';
import Header from './Header';
import AddTodo from './AddTodo';
import TodoItemList from './TodoItemLIst';
import TodoFilter from './TodoFilter';
const MainContent = ({
  onAddTodo,
  todos,
  setDeleteID,
  handleToggleComplete,
  handleUpdateTodos,
  onReorder,
}) => {
  const [filter, setFilter] = useState('all');
  const filtredTodos = todos.filter(todo => {
    if (filter === 'completed') return todo.completed;
    if (filter === 'active') return !todo.completed;
    return true;
  });
  return (
    <div className='mx-auto flex flex-col gap-10'>
      <Header />
      <AddTodo handleAddTodo={onAddTodo} />
      <TodoFilter filter={filter} setFilter={setFilter} />
      <TodoItemList
        todos={filtredTodos}
        setDeleteID={setDeleteID}
        handleToggleComplete={handleToggleComplete}
        handleUpdateTodos={handleUpdateTodos}
        onReorder={onReorder}
      />
    </div>
  );
};
export default MainContent;
