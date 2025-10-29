import { API_URL } from '../constans/todos';
export const useTodoApi = () => {
  const fetchTodos = async () => {
    const respose = await fetch(API_URL);

    if (!respose.ok) throw new Error('Failed fetch todos');
    return respose.json();
  };

  const createTodo = async todo => {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(todo),
    });
    if (!res.ok) throw new Error('Failed to create todos');
    return res.json();
  };

  const updateTodo = async (id, todo) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(todo),
    });
    if (!res.ok) throw new Error('Failed to update todos');
    return res.json();
  };

  const deleteTodo = async id => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Failed to delete todos');
    return res;
  };

  return { fetchTodos, createTodo, updateTodo, deleteTodo };
};
