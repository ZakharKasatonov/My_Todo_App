import { useLocalStorage } from './useLocalStorage';
import { useTodoApi } from './useTodoApi';
import { arrayMove } from '@dnd-kit/sortable';
import { useTodoHelpers } from './useTodoHelpers';

export const useTodoActions = ({ todos, setTodos, setIsDelCompleted }) => {
  const { saveToLocalStorage } = useLocalStorage();
  const { createTodo, updateTodo, deleteTodo } = useTodoApi();
  const { createNewTodo, updatedTodoData } = useTodoHelpers();
  async function onAddTodo(text, deadLine) {
    const newTodo = createNewTodo(text, deadLine, todos.length + 1);

    const updatedTodos = [...todos, newTodo];
    setTodos(updatedTodos);

    try {
      const createdTodo = await createTodo(newTodo);

      const synced = updatedTodos.map(item =>
        item.id === newTodo.id ? createdTodo : item
      );

      setTodos(synced);
      saveToLocalStorage(synced);
    } catch (error) {
      console.error(`Erroro:`, error);
      setTodos(todos);
    }
  }

  const handleUpdateTodos = async (id, newText, newDeadLine) => {
    const todotoUp = todos.find(todo => todo.id === id);

    if (!todotoUp) return;

    const newTodo = updatedTodoData(todotoUp, newText, newDeadLine);

    const updatedTodos = todos.map(item => (item.id === id ? newTodo : item));

    setTodos(updatedTodos);

    try {
      await updateTodo(id, newTodo);
      saveToLocalStorage(updatedTodos);
    } catch (error) {
      console.error('Err of update : ', error);
      setTodos(todos);
    }
  };

  async function handleToggleComplete(id) {
    const todotoUp = todos.find(item => item.id === id);

    const newTodo = {
      ...todotoUp,
      completed: !todotoUp.completed,
    };

    const updatedTodos = todos.map(item => (item.id === id ? newTodo : item));

    setTodos(updatedTodos);

    try {
      await updateTodo(id, newTodo);
      saveToLocalStorage(updatedTodos);
    } catch (error) {
      console.error('Err of update : ', error);
      setTodos(todos);
    }
  }

  async function onDeleteTodo(todoId) {
    const prev = todos;
    const prevTodos = todos.filter(item => item.id !== todoId);
    setTodos(prevTodos);

    try {
      await deleteTodo(todoId);
      saveToLocalStorage(prevTodos);
    } catch (error) {
      console.error('error of delete', error);
      setTodos(prev);
    }
  }

  const hasCompleted = todos.some(item => item.completed);
  const handleDeleteCompleted = () => {
    if (!hasCompleted) return;
    setIsDelCompleted(true);
  };

  async function confirmDelCompleted() {
    const prevtodos = [...todos];

    const prevIds = prevtodos
      .filter(item => item.completed)
      .map(item => item.id);

    setTodos(prevtodos.filter(item => !item.completed));

    const failarr = [];

    for (const id of prevIds) {
      try {
        await deleteTodo(id);
      } catch (error) {
        console.error(`error of delete todo ${id}`, error);
        failarr.push(id);
      }
    }

    if (failarr.length > 0) {
      const todosToUp = prevtodos.filter(
        todo => !todo.completed || failarr.includes(todo.id)
      );
      setTodos(todosToUp);
    }
    setIsDelCompleted(false);
  }
  const onReorder = async (activeId, overId) => {
    if (!overId) return;

    let reordered;

    const activeIndex = todos.findIndex(todo => todo.id === activeId);
    const overIndex = todos.findIndex(todo => todo.id === overId);
    if (activeIndex === -1 || overIndex === -1 || activeIndex === overIndex)
      return todos;

    reordered = arrayMove(todos, activeIndex, overIndex).map((todo, i) => ({
      ...todo,
      order: i + 1,
    }));
    setTodos(reordered);

    try {
      for (const todo of reordered) {
        await updateTodo(todo.id, todo);
      }
      saveToLocalStorage(reordered);
    } catch (error) {
      console.error('error in drag n drop', error);

      setTodos(todos);
    }
  };

  return {
    onAddTodo,
    handleUpdateTodos,
    onReorder,
    confirmDelCompleted,
    onDeleteTodo,
    handleDeleteCompleted,
    handleToggleComplete,
    hasCompleted,
  };
};
