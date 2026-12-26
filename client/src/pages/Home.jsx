import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Navigate } from "react-router-dom";
import { getUser } from "../store/slices/authSlice";
import SideBar from "../layout/SideBar";
import AdminDashboard from "../components/AdminDashboard";
import UserDashboard from "../components/UserDashboard";
import BookManagement from "../components/BookManagement";
import Catalog from "../components/Catalog";
import Users from "../components/Users";
import MyBorrowedBooks from "../components/MyBorrowedBooks";

const Home = () => {
  const dispatch = useDispatch();

  const [isSideBarOpen, setIsSideBarOpen] = useState(false);
  const [selectedComponent, setSelectedComponent] = useState("Dashboard");
  

  // Hooks must run before any conditional return
  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]);

 const { user, isAuthenticated, loading } = useSelector((state) => state.user);

if (loading) {
  return <p className="p-6">Loading...</p>;
}
if (!isAuthenticated) {
  return <Navigate to="/login" replace />;
}

  const renderComponent = () => {
    if (user?.role === "Admin") {
      switch (selectedComponent) {
        case "Dashboard":
          return <AdminDashboard />;
        case "Books":
          return <BookManagement />;
        case "Catalog":
          return <Catalog />;
        case "Users":
          return <Users />;
        case "My Borrowed Books":
          return <MyBorrowedBooks />;
        default:
          return <AdminDashboard />;
      }
    }

    // Regular users
    switch (selectedComponent) {
      case "Books":
        return <BookManagement />;
      case "Catalog":
        return <Catalog />;
      case "My Borrowed Books":
        return <MyBorrowedBooks />;
      default:
        return <UserDashboard />;
    }
  };

  return (
    <div className="flex min-h-screen">
      <SideBar
        isSideBarOpen={isSideBarOpen}
        setIsSideBarOpen={setIsSideBarOpen}
        setSelectedComponent={setSelectedComponent}
      />

      <main className="flex-1 min-w-0">
        {/* Hamburger (mobile only) */}
        <button
          className="md:hidden m-3 px-3 py-1 border rounded"
          onClick={() => setIsSideBarOpen(true)}
        >
          ☰
        </button>

        {renderComponent()}
      </main>
    </div>
  );
};

export default Home;