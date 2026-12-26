import React from "react";
import { useDispatch } from "react-redux";
import { toggleReadBookPopup } from "../store/slices/popUpSlice";

const ReadBookPopup = ({ book }) => {
  const dispatch = useDispatch();

  return (
    <div className="fixed inset-0 bg-black/50 p-5 flex items-center justify-center z-50">
      <div className="w-full bg-white rounded-lg shadow-lg md:w-1/3">
        <div className="flex justify-between items-center bg-black text-white px-6 py-4 rounded-t-lg">
          <h2 className="text-lg text-white font-bold">View Book Info</h2>
          <button
            type="button"
            className="text-lg font-bold"
            onClick={() => dispatch(toggleReadBookPopup())}
          >
            &times;
          </button>
        </div>

        <div className="p-6">
          <div className="mb-4">
            <label className="block text-gray-900 font-medium">Book Title</label>
            <p className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-100">
              {book?.title}
            </p>
          </div>

          <div className="mb-4">
            <label className="block text-gray-900 font-medium">Author</label>
            <p className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-100">
              {book?.author}
            </p>
          </div>

          <div className="mb-4">
            <label className="block text-gray-900 font-medium">Description</label>
            <p className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-100">
              {book?.description}
            </p>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
              onClick={() => dispatch(toggleReadBookPopup())}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadBookPopup;