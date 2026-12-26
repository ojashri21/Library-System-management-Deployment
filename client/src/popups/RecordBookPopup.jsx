import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleRecordBookPopup } from "../store/slices/popUpSlice";
import { recordBorrowBook } from "../store/slices/borrowSlice";

const RecordBookPopup = ({ bookId }) => {
  const dispatch = useDispatch();
  const [email, setEmail] = useState("");

  const handleRecordBook = (e) => {
    e.preventDefault();
    dispatch(recordBorrowBook(email, bookId));
    dispatch(toggleRecordBookPopup());
  };

  return (
    <div className="fixed inset-0 bg-black/50 p-5 flex items-center justify-center z-50">
      <div className="w-full bg-white rounded-lg shadow-lg md:w-1/3">
        <div className="flex justify-between items-center bg-black text-white px-6 py-4 rounded-t-lg">
          <h2 className="text-lg font-bold">Record Book</h2>
          <button
            type="button"
            className="text-lg font-bold"
            onClick={() => dispatch(toggleRecordBookPopup())}
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleRecordBook} className="p-6">
          <div className="mb-4">
            <label className="block text-gray-900 font-medium">User Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Borrower's Email"
              className="w-full px-4 py-2 border border-gray-300 rounded-md"
              required
            />
          </div>

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
              onClick={() => dispatch(toggleRecordBookPopup())}
            >
              Close
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-white bg-black rounded-md hover:bg-gray-800"
            >
              Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RecordBookPopup;