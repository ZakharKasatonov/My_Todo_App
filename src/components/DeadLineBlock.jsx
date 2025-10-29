const DeadLineBlock = ({
  showDeadLineInput,
  deadLine,
  setDeadLine,
  handleCancelDeadLine,
  setShowDeadLineInput,
}) => {
  return (
    <>
      {showDeadLineInput ? (
        <div className='flex items-center gap-2 text-text-light dark:text-text-dark mt-3'>
          <div className=' border-2 p-2 border-btn-light-hv dark:border-btn-dark-hv rounded-2xl '>
            <input
              type='datetime-local'
              value={deadLine}
              onChange={e => setDeadLine(e.target.value)}
              className='focus:outline-0'
            />
          </div>
          <button
            type='button'
            onClick={handleCancelDeadLine}
            className='cursor-pointer text-text-light dark:text-text-dark'
          >
            Cancel
          </button>
        </div>
      ) : (
        <div className='flex w-full justify-center mt-3'>
          <button
            type='button'
            onClick={() => setShowDeadLineInput(true)}
            className=' cursor-pointer mr-27 text-text-light dark:text-text-dark hover:text-btn-dark  dark:hover:text-btn-light-hv transition-colors duration-300'
          >
            + Add dead line
          </button>
        </div>
      )}
    </>
  );
};

export default DeadLineBlock;
