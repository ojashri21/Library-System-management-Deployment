import React, { useEffect, useState } from "react";
import logo_with_title from "../assets/logo-with-title-black.png";
import returnIcon from "../assets/redo.png";
import browseIcon from "../assets/pointing.png";
import bookIcon from "../assets/book-square.png";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  ArcElement,
} from "chart.js";
import logo from "../assets/black-logo.png";
import { useSelector } from "react-redux";
import Header from "../layout/Header";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement,
  ArcElement
);

const UserDashboard = () => {
  const { settingPopup } = useSelector((state) => state.popup);
  const {userBorrowedBooks } = useSelector((state) => state.borrow);

  const [totalBorrowedBooks, setTotalBorrowedBooks] = useState(0);
    const [totalReturnedBooks, setTotalReturnedBooks] = useState(0);

    useEffect(() => {
      let numberOfTotalBorrowedBooks = userBorrowedBooks.filter(
        (book) => book.returned === false
      );
      let numberOfTotalReturnedBooks = userBorrowedBooks.filter(
        (book) => book.returned === true
      );
      setTotalBorrowedBooks(numberOfTotalBorrowedBooks.length);
      setTotalReturnedBooks(numberOfTotalReturnedBooks.length);

    }, [userBorrowedBooks]);

    const data = {
      labels: ["Total Borrowed Books", "Total Returned Books"],
      datasets: [
        {
          data: [totalBorrowedBooks, totalReturnedBooks],
          backgroundColor: ["#3D3E3E", "#151619"],
          hoverOffset: 4,
        },
      ],
    };




  return (
    <>
      <main className="relative flex-1 p-6 pt-28">
        <Header />
        <div className="flex flex-col xl:flex-row gap-7">
          {/* LEFT SIDE */}
          <div className="flex flex-[4] flex-col gap-7 py-5">
            <div className="flex items-center gap-3 bg-white p-5 min-h-[120px] rounded-lg transition hover:shadow-inner duration-300">
              <span className="w-[2px] bg-black h-20"></span>
              <span className="bg-gray-300 h-20 min-w-20 flex justify-center items-center rounded-lg">
                <img src={bookIcon} alt="book-icon" className="w-8 h-8" />
              </span>
              <p className="text-lg xl:text-xl font-semibold">Your Borrowed Book List</p>
            </div>
            <div className="flex items-center gap-3 bg-white p-5 min-h-[120px] rounded-lg transition hover:shadow-inner duration-300">
              <span className="w-[2px] bg-black h-20"></span>
              <span className="bg-gray-300 h-20 min-w-20 flex justify-center items-center rounded-lg">
                <img src={returnIcon} alt="return-icon" className="w-8 h-8" />
              </span>
              <p className="text-lg xl:text-xl font-semibold">Your Returned Book List</p>
            </div>

            <div className="flex flex-col lg:flex-row items-center gap-7">
            <div className="flex items-center gap-3 bg-white p-5 min-h-[120px] rounded-lg transition hover:shadow-inner duration-300 w-full lg:flex-1">
              <span className="w-[2px] bg-black h-20"></span>
              <span className="bg-gray-300 h-20 min-w-20 flex justify-center items-center rounded-lg">
                <img src={browseIcon} alt="browse-icon" className="w-8 h-8" />
              </span>
              <p className="text-lg xl:text-xl font-semibold">Let's browse books inventory</p>
            </div>
              <div className="flex-1 flex justify-center">
                <img src={logo_with_title} alt="logo" className="w-auto max-h-28" />
              </div>
            </div>

            <div className="bg-white p-7 text-lg sm:text-xl xl:text-3xl min-h-52 font-semibold relative flex-1 flex justify-center items-center rounded-2xl">
              <h4>"A good book opens a new door every time you read it."</h4>
              <p className="text-gray-700 text-sm sm:text-lg absolute right-[35px] bottom-[10px]">
                ~ BookWorm Team
              </p>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-[2] flex-col items-center justify-between gap-10 py-5">
            <div className="w-full max-w-sm">
              <Pie data={data} options={{ cutout: 0 }} />
            </div>

            <div className="flex items-center gap-5 bg-white rounded-lg p-5">
              <img src={logo} alt="logo" className="w-auto h-14" />
              <span className="w-[2px] bg-black h-16"></span>
              <div>
                <p className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#3D3E3E]"></span>
                  Total Borrowed Books
                </p>
                <p className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#151619]"></span>
                  Total Returned Books
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default UserDashboard;





//react js chart chart.js we use this  we use pie chart from reactjs chart.js