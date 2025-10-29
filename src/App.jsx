import { lazy, useState, Suspense } from 'react';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import ToggleTheme from './components/ToggleTheme';
import DeleteAllBtn from './components/DeleteAllBtn';
import { getInitialTheme } from './helpers/getInitialTheme';
import { toogleTheme } from './helpers/toogleTheme';
import { useTodoMenegment } from './hooks/useTodoManegment';
import Loader from './components/Loader';
const MainContent = lazy(() => import('./components/MainContent'));
function App() {
  const [theme, setTheme] = useState(getInitialTheme());

  const {
    todos,
    deleteID,
    setDeleteID,
    isDelCompleted,
    setIsDelCompleted,
    handleDeleteCompleted,
    confirmDelCompleted,
    onAddTodo,
    onDeleteTodo,
    handleToggleComplete,
    handleUpdateTodos,
    hasCompleted,
    onReorder,
  } = useTodoMenegment();

  return (
    <div
      data-theme={theme}
      className=' bg-bg-light flex-col dark:bg-bg-dark flex pt-20  min-h-screen transition-colors duration-300'
    >
      <div className='mb-6'>
        <div className='flex justify-center mb-5 items-center cursor-pointer'>
          <ToggleTheme
            theme={theme}
            toogleTheme={() => toogleTheme(setTheme)}
          />
        </div>
      </div>
      <Suspense fallback={<Loader />}>
        <MainContent
          onAddTodo={onAddTodo}
          todos={todos}
          setDeleteID={setDeleteID}
          handleToggleComplete={handleToggleComplete}
          handleUpdateTodos={handleUpdateTodos}
          onReorder={onReorder}
        />
      </Suspense>

      <DeleteConfirmModal
        deleteID={deleteID}
        onCancel={() => setDeleteID(null)}
        onDelete={() => {
          onDeleteTodo(deleteID);
          setDeleteID(null);
        }}
        messege='Are you sure to deleting this Todo?'
      />

      <DeleteConfirmModal
        isDelCompleted={isDelCompleted}
        onCancel={() => setIsDelCompleted(false)}
        onDelete={confirmDelCompleted}
        messege={`Are you sure you want to delete all completed todos? (${
          todos.filter(item => item.completed).length
        })`}
      />

      <DeleteAllBtn
        handleDeleteCompleted={handleDeleteCompleted}
        hasCompleted={hasCompleted}
      />
    </div>
  );
}

export default App;
