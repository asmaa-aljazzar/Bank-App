const DeleteBtn = ({ onDelete }) => {
  return (
    <button
      type="button"
      onClick={onDelete}
      className="mt-2 cursor-pointer rounded-md border border-red-200 bg-red-50 px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
    >
      Delete
    </button>
  )
}

export default DeleteBtn