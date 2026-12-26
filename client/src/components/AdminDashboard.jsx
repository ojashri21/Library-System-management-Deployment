import React, { useEffect } from "react";
import bookIcon from "../assets/book-square.png";
import browseIcon from "../assets/pointing.png";
import logo from "../assets/black-logo.png";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, Tooltip, Legend, ArcElement } from "chart.js";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllBorrowedBooks } from "../store/slices/borrowSlice";
import Header from "../layout/Header";
import { CircleUserRound, Users } from "lucide-react";

ChartJS.register(Tooltip, Legend, ArcElement);

const AdminDashboard = () => {
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.user);
  const users = useSelector((state) => state.users.users);
  const { books } = useSelector((state) => state.book);
  const { allBorrowedBooks } = useSelector((state) => state.borrow);

  useEffect(() => {
    dispatch(fetchAllBorrowedBooks());
  }, [dispatch]);

  const totalUsers = users?.filter((item) => item.role === "User").length || 0;
  const totalAdmins = users?.filter((item) => item.role === "Admin").length || 0;
  const totalBooks = books?.length || 0;
  const totalBorrowed = allBorrowedBooks?.filter((book) => !book.returnDate).length || 0;
  const totalReturned = allBorrowedBooks?.filter((book) => book.returnDate).length || 0;

  const data = {
    labels: ["Total Borrowed Books", "Total Returned Books"],
    datasets: [
      {
        data: [totalBorrowed, totalReturned],
        backgroundColor: ["#3D3E3E", "#151619"],
        hoverOffset: 4,
      },
    ],
  };

  const cards = [
    { icon: <Users className="w-8 h-8" />, title: "Total User Base", count: totalUsers },
    { icon: <img src={bookIcon} alt="books" className="w-8 h-8" />, title: "Total Book Count", count: totalBooks },
    { icon: <img src={browseIcon} alt="admins" className="w-8 h-8" />, title: "Total Admin Count", count: totalAdmins },
  ];

  return (
    <main className="relative flex-1 p-6 pt-28 bg-gray-100">
      <Header />
      <div className="flex flex-col-reverse xl:flex-row gap-7 min-h-[calc(100vh-8.5rem)]">
        {/* LEFT SIDE */}
        <div className="flex flex-[2] flex-col items-center justify-between gap-10 lg:py-5">
          <div className="w-full max-w-sm">
            {totalBorrowed + totalReturned > 0 ? (
              <Pie data={data} options={{ cutout: 0 }} />
            ) : (
              <p className="text-center text-gray-600">No borrow records yet.</p>
            )}
          </div>

          <div className="flex items-center gap-5 bg-white rounded-lg p-5">
            <img src={logo} alt="logo" className="w-auto h-14" />
            <span className="w-[2px] bg-black h-16"></span>
            <div>
              <p className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-[#3D3E3E]"></span>
                <span>Total Borrowed Books</span>
              </p>
              <p className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-[#151619]"></span>
                <span>Total Returned Books</span>
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-[4] flex-col gap-7 lg:px-7 lg:py-5">
          {/* Cards and profile */}
          <div className="flex flex-col lg:flex-row justify-between items-start gap-7">
            <div className="flex w-full lg:max-w-[240px] flex-col gap-4">
              {cards.map((card) => (
                <div
                  key={card.title}
                  className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm transition hover:shadow-inner duration-300"
                >
                  <span className="bg-gray-300 h-16 min-w-16 flex justify-center items-center rounded-lg">
                    {card.icon}
                  </span>
                  <span className="w-[2px] bg-black h-16"></span>
                  <div>
                    <h4 className="text-2xl font-black">{card.count}</h4>
                    <p className="text-sm font-light text-gray-700">{card.title}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm w-full lg:max-w-md self-stretch flex flex-col justify-center items-center gap-4">
              {user?.avatar?.url ? (
                <img
                  src={user.avatar.url}
                  alt="avatar"
                  className="rounded-full w-28 h-28 object-cover shrink-0"
                />
              ) : (
                <CircleUserRound className="w-28 h-28 shrink-0" />
              )}
              <h2 className="text-xl 2xl:text-2xl font-semibold text-center shrink-0 overflow-visible">{user && user.name}</h2>
              <p className="text-gray-600 text-sm text-center shrink-0 overflow-visible">
                Welcome to your admin dashboard. Manage your library and keep track of its statistics here.
              </p>
            </div>
          </div>

          {/* Quote */}
          <div className="relative flex items-center bg-white rounded-lg shadow-sm p-5 pb-12 min-h-52">
            <h4 className="text-xl 2xl:text-3xl font-semibold overflow-visible">
              "Every journey through a book helps us grow, and leads us a little closer to wisdom and good character."
            </h4>
            <p className="absolute right-8 bottom-3 text-sm text-gray-700">~ BookWorm Team</p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AdminDashboard;