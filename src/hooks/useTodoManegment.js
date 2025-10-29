import { useState, useEffect } from 'react';
import { useTodoActions } from './useTodoActions';
import { useLocalStorage } from './useLocalStorage';
import { useTodoApi } from './useTodoApi';
import { useTodoHelpers } from './useTodoHelpers';
export const useTodoMenegment = () => {
  const [todos, setTodos] = useState([]);
  const [deleteID, setDeleteID] = useState(null);
  const [isDelCompleted, setIsDelCompleted] = useState(false);
  const { loadFromLocalStorage, saveToLocalStorage } = useLocalStorage();
  const { fetchTodos } = useTodoApi();
  const { sorted } = useTodoHelpers();

  useEffect(() => {
    const loadData = async () => {
      const savedTodos = sorted(loadFromLocalStorage());

      setTodos(savedTodos);
      try {
        const res = await fetchTodos();
        const serverTodos = res;
        const sortedServer = [...serverTodos].sort((a, b) => a.order - b.order);

        setTodos(sortedServer);
        saveToLocalStorage(sortedServer);
      } catch (error) {
        console.error('err of load data', error);
      }
    };
    loadData();
  }, []);
  const actions = useTodoActions({
    todos,
    setTodos,
    setIsDelCompleted,
  });

  return {
    todos,
    deleteID,
    setDeleteID,
    isDelCompleted,
    setIsDelCompleted,
    ...actions,
  };
};
