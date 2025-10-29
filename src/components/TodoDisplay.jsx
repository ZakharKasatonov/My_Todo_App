import formatDate from '../helpers/formatDate';
import CheckBoxButton from './CheckBoxButton';
function TodoDisplay({ handleToogleDone, todo }) {
  return (
    <div className='flex w-full sm:justify-between flex-col sm:flex-row justify-center'>
      <div className='flex items-center justify-center'>
        <CheckBoxButton handleToogleDone={handleToogleDone} todo={todo} />
        <h3 className='text-xl pl-2'>
          {todo.completed ? <s> {todo.name} </s> : todo.name}
        </h3>
      </div>
      <div className='flex flex-col gap-1 cursor-pointer justify-start'>
        <span className={'ml-7 text-sm   text-gray-500 '}>
          Created at: {formatDate(todo.createdAt)}
        </span>
        {todo.deadLine && (
          <span
            className={` ml-7 text-sm  ${
              todo.completed
                ? 'text-black dark:text-gray-300 '
                : new Date(todo.deadLine) < new Date()
                ? ' text-red-500'
                : 'text-black dark:text-gray-300'
            }`}
          >
            Do before: {formatDate(todo.deadLine)}
          </span>
        )}
      </div>
    </div>
  );
}

export default TodoDisplay;
