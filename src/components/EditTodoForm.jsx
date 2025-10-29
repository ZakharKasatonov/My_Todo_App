import CheckBoxButton from './CheckBoxButton';
function EditTodoForm({
  todo,
  setEditRef,
  handleToogleDone,
  editText,
  setEditText,
  handleSave,
  setEditDeadLine,
  editDeadLine,
}) {
  return (
    <div className='flex justify-between items-center ' ref={setEditRef}>
      <CheckBoxButton handleToogleDone={handleToogleDone} todo={todo} />
      <div className='flex flex-col my-2 ml-5 gap-2'>
        <input
          id='1'
          type='text'
          value={editText}
          onChange={e => setEditText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSave()}
          className='p-0.5 pl-2 rounded-full border-2 dark:border-btn-dark border-btn-light focus:outline-0 '
        />
        <div className='flex flex-col sm:flex-row gap-2 '>
          <input
            id='2'
            type='datetime-local'
            value={editDeadLine ?? ''}
            onChange={e => setEditDeadLine(e.target.value)}
            className='sm:flex-1 p-0.5 pl-2 rounded-full border-2 dark:border-btn-dark-hv border-btn-light-hv focus:outline-0'
          />
          <button
            onClick={handleSave}
            className='flex justify-center items-center sm:px-3 sm:py-1 border-2 rounded-full border-green-300 py-0.5 hover:bg-green-50 dark:hover:bg-green-800
                 text-green-600 hover:text-green-700 cursor-pointer transition-colors text-sm sm:text-base'
          >
            <span className='hidden sm:inline  mr-1'>Done</span>
            <span className='sm:hidden mr-1 '>OK</span>
            <img
              width='25'
              height='25'
              src='https://img.icons8.com/color/48/checkmark--v1.png'
              alt='checkmark--v1'
            />
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditTodoForm;
