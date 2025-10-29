const DeleteAllBtn = ({ handleDeleteCompleted, hasCompleted }) => {
  if (!hasCompleted) return null;
  return (
    <div
      onClick={handleDeleteCompleted}
      className='flex justify-center items-center'
    >
      <button className=' w-70 px-4 py-2 mt-5 rounded-xl text-white bg-red-500 hover:bg-red-600 transition-colors'>
        Delete all completed Todo's
      </button>
    </div>
  );
};
export default DeleteAllBtn;
