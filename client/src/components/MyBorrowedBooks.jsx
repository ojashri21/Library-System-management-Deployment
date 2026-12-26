import React, { useState, useEffect } from "react";
import { BookA } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleReadBookPopup } from "../store/slices/popUpSlice";
import Header from "../layout/Header";

const MyBorrowedBooks = () => {
  const dispatch = useDispatch();

  const { books } = useSelector((state) => state.book);
  const { userBorrowedBooks } = useSelector((state) => state.borrow);
  const { readBookPopup } = useSelector((state) => state.popup);

  const [filter, setFilter] = useState("nonReturned");
  const returnBooks = userBorrowedBooks?.filter((book) => {
    return book.returned == true;
  });

  const nonReturnBooks = userBorrowedBooks?.filter((book) => {
    return book.returned == false ;
  });

  const booksToDisplay =
  filter === "returned" ? returnBooks : nonReturnBooks;



  const [readBook, setReadBook] = useState({});
  const openReadPopup = (id) => {
    const book = books.find((book) => book._id === id);
    setReadBook(book);
    dispatch(toggleReadBookPopup());
  };

  const formatDate = (timeStamp) => {
    const date = new Date(timeStamp);
    const formattedDate =`${String(date.getDate()).padStart(2, "0")}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}-${String(date.getFullYear())}`

    const FormattedTime = `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()
    ).padStart(2, "0")}:${String(date.getSeconds()).padStart(2, "0")}`;
    const result = `${formattedDate} ${FormattedTime}`;
    return result
  };

  const tabClass = (value) =>
    `py-2 px-4 w-full sm:w-72 border-2 rounded-md font-semibold ${
      filter === value
        ? "bg-black text-white border-black"
        : "bg-gray-200 text-black border-gray-200 hover:bg-gray-300"
    }`;

  return (
    <main className="relative flex-1 p-6 pt-28">
      <Header />
<header className="flex flex-col gap-3 md:flex-row md:justify-between md:items-center">
      <h2 className="text-xl font-medium md:text-2xl md:font-semibold">
        Borrowed Books
      </h2>

      <div className="flex flex-col sm:flex-row gap-3 md:items-center mt-4">
        <button className={tabClass("returned")} onClick={() => setFilter("returned")}>
          Returned Books
        </button>
        <button className={tabClass("nonReturned")} onClick={() => setFilter("nonReturned")}>
          Non-Returned Books
        </button>
      </div>
      </header>

      {booksToDisplay?.length > 0 ? (
        <div className="mt-6 overflow-auto bg-white rounded-md shadow-lg">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th className="px-4 py-2 text-left">ID</th>
                <th className="px-4 py-2 text-left">Book Title</th>
                <th className="px-4 py-2 text-left">Borrowed Date</th>
                <th className="px-4 py-2 text-left">Due Date</th>
                <th className="px-4 py-2 text-left">Returned</th>
                <th className="px-4 py-2 text-left">View</th>
              </tr>
            </thead>
            <tbody>
              {booksToDisplay.map((book, index) => (
                <tr key={book._id || index} className={(index + 1) % 2 === 0 ? "bg-gray-50" : ""}>
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2">{book.bookTitle}</td>
                  <td className="px-4 py-2">{formatDate(book.borrowDate)}</td>
                  <td className="px-4 py-2">{formatDate(book.dueDate)}</td>
                  <td className="px-4 py-2">{book.returned ? "Yes" : "No"}</td>
                  <td className="px-4 py-2">
                    <button onClick={() => openReadPopup(book.bookId)} aria-label="View book">
                      <BookA />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <h3 className="text-xl mt-5 font-medium">
          No {filter === "returned" ? "returned" : "non-returned"} books found.
        </h3>
      )}

      {readBookPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5">
          <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6 space-y-3">
            <h3 className="text-xl font-semibold">{readBook?.title}</h3>
            <p><b>Author:</b> {readBook?.author}</p>
            <p><b>Description:</b> {readBook?.description}</p>
            <button
              className="px-4 py-2 bg-black text-white rounded-md"
              onClick={() => dispatch(toggleReadBookPopup())}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
};

export default MyBorrowedBooks;