import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteBook } from "../store/slices/bookSlice";
import { toggleDeleteBookPopup } from "../store/slices/popUpSlice";

const DeleteBookPopup = ({ book }) => {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.book);

  const handleDelete = () => {
    dispatch(deleteBook(book._id));
    dispatch(toggleDeleteBookPopup());
  };

  return (
    <div className="fixed inset-0 bg-black/50 p-5 flex items-center justify-center z-50">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold mb-3">Delete book</h3>
        <p className="text-gray-700 mb-6">
          Delete <strong>{book?.title}</strong>? This cannot be undone.
        </p>
        <div className="flex justify-end gap-3">
          <button
            type="button"
            className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
            onClick={() => dispatch(toggleDeleteBookPopup())}
          >
            Cancel
          </button>
          <button
            type="button"
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50"
            onClick={handleDelete}
            disabled={loading || !book}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteBookPopup;