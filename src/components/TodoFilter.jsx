const TodoFilter = ({ filter, setFilter }) => {
  const buttonClasses = currentFilter =>
    `px-4 py-1 rounded-xl transition-colors cursor-pointer ${
      filter === currentFilter
        ? 'dark:bg-blue-300 hover:bg-blue-500 bg-blue-400 text-black'
        : 'text-bg-light hover:bg-gray-600 bg-gray-500'
    }`;
  return (
    <div className='flex justify-center items-center gap-2 '>
      <button className={buttonClasses('all')} onClick={() => setFilter('all')}>
        All
      </button>
      <button
        className={buttonClasses('completed')}
        onClick={() => setFilter('completed')}
      >
        Completed
      </button>
      <button
        className={buttonClasses('active')}
        onClick={() => setFilter('active')}
      >
        Active
      </button>
    </div>
  );
};
export default TodoFilter;
