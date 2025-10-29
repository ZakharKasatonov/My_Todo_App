export default function DeleteConfirmModal({
  onCancel,
  onDelete,
  messege,
  deleteID,
  isDelCompleted,
}) {
  const showModal = deleteID || isDelCompleted;
  if (!showModal) return null;
  return (
    <div className='fixed inset-0'>
      <div
        onClick={onCancel}
        className='absolute inset-0 bg-black/40 backdrop-blur-sm z-11 flex items-center justify-center'
      >
        <div
          onClick={e => e.stopPropagation()}
          className='relative z-12 bg-white dark:bg-gray-500 p-5 px-10 rounded-lg '
        >
          <div className=' flex flex-col gap-4 dark:text-gray-300 text-gray-800 mb-10 mt-5 pr-15'>
            <h1 className='text-2xl font-bold '>Deleting Todo</h1>
            <p>{messege}</p>
          </div>
          <div className=' flex justify-end items-center'>
            <button
              onClick={onCancel}
              className='dark:bg-gray-700 cursor-pointer transition-colors hover:bg-gray-600 bg-gray-400 p-3 px-5 mr-3 rounded-xl text-white dark:text-gray-300'
            >
              Cancel
            </button>
            <button
              onClick={onDelete}
              className='hover:bg-red-800  cursor-pointer transition-colors dark:bg-red-700 bg-red-400 p-3 px-5  rounded-xl dark:text-gray-200 text-white'
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
