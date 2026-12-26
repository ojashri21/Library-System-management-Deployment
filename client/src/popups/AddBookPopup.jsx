import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleAddBookPopup } from "../store/slices/popUpSlice";
import { addBook } from "../store/slices/bookSlice";

const AddBookPopup = () => {
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");

  const handleAddBook = (e) => {
    e.preventDefault();
    dispatch(addBook({ title, author, price, quantity, description }));
    dispatch(toggleAddBookPopup());
  };

  const inputClass = "w-full px-4 py-2 border border-gray-300 rounded-md";

  return (
    <div className="fixed inset-0 bg-black/50 p-5 flex items-center justify-center z-50">
      <div className="w-full max-h-full overflow-y-auto bg-white rounded-lg shadow-lg md:w-1/3">
        <div className="flex justify-between items-center bg-black text-white px-6 py-4 rounded-t-lg">
          <h2 className="text-lg font-bold">Add Book</h2>
          <button
            type="button"
            className="text-lg font-bold"
            onClick={() => dispatch(toggleAddBookPopup())}
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleAddBook} className="p-6">
          <div className="mb-4">
            <label className="block text-gray-900 font-medium">Book Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder="Book Title" className={inputClass} required />
          </div>

          <div className="mb-4">
            <label className="block text-gray-900 font-medium">Author</label>
            <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)}
              placeholder="Author Name" className={inputClass} required />
          </div>

          <div className="mb-4">
            <label className="block text-gray-900 font-medium">Price</label>
            <input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)}
              placeholder="Book Price" className={inputClass} required />
          </div>

          <div className="mb-4">
            <label className="block text-gray-900 font-medium">Quantity</label>
            <input type="number" min="0" value={quantity} onChange={(e) => setQuantity(e.target.value)}
              placeholder="Book Quantity" className={inputClass} required />
          </div>

          <div className="mb-4">
            <label className="block text-gray-900 font-medium">Description</label>
            <textarea rows="3" value={description} onChange={(e) => setDescription(e.target.value)}
              placeholder="Book Description" className={inputClass} required />
          </div>

          <div className="flex justify-end space-x-4">
            <button type="button" onClick={() => dispatch(toggleAddBookPopup())}
              className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300">
              Close
            </button>
            <button type="submit"
              className="px-4 py-2 text-white bg-black rounded-md hover:bg-gray-800">
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBookPopup;