function DeleteBtn({ onDelete }) {
  return (
    <div className='flex'>
      <button
        onClick={onDelete}
        className='opacity-0 cursor-pointer group-hover:opacity-100 hover:text-red-600 hover:fill-red-600 transition-all duration-300 mx-4'
      >
        <img
          width='24'
          height='24'
          src='https://img.icons8.com/material-outlined/24/trash--v1.png'
          alt='trash--v1'
        />
      </button>
    </div>
  );
}

export default DeleteBtn;
