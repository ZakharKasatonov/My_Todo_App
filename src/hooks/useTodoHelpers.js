export const useTodoHelpers = () => {
  const sorted = todos => {
    return [...todos].sort((a, b) => a.order - b.order);
  };

  const createNewTodo = (text, deadLine, order) => ({
    id: Date.now(),
    name: text,
    completed: false,
    createdAt: new Date().toISOString(),
    deadLine: deadLine || null,
    order,
  });

  const updatedTodoData = (todo, newText, newDeadLine) => ({
    ...todo,
    name: newText,
    deadLine: newDeadLine,
  });

  return { sorted, createNewTodo, updatedTodoData };
};
