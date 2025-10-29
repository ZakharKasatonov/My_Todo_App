function CheckBoxButton({ handleToogleDone, todo }) {
  return (
    <button
      onClick={() => handleToogleDone(todo)}
      onDoubleClick={e => e.stopPropagation()}
      className={`p-1 ml-3 rounded-full border-2 hover:bg-gray-500 transition-colors duration-300 z-100${
        todo.completed
          ? 'border-green-400 bg-green-400 hover:bg-green-600'
          : 'border-bg-dark dark:border-bg-light '
      }`}
    >
      <img
        width='24'
        height='24'
        src='https://img.icons8.com/material-outlined/24/checkmark--v1.png'
        alt='checkmark--v1'
      />
    </button>
  );
}

export default CheckBoxButton;
