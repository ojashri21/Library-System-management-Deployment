import React, { useEffect } from "react";
import logo_with_title from "../assets/logo-with-title.png";
import logoutIcon from "../assets/logout.png";
import closeIcon from "../assets/white-close-icon.png";
import dashboardIcon from "../assets/element.png";
import bookIcon from "../assets/book.png";
import settingIcon from "../assets/setting-white.png";
import catalogIcon from "../assets/catalog.png";
import usersIcon from "../assets/people.png";
import {RiAdminFill} from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { logout, resetAuthSlice } from "../store/slices/authSlice";
import { toast } from "react-toastify";
import { toggleAddNewAdminPopup, toggleSettingPopup } from "../store/slices/popUpSlice";
import SettingPopup from "../popups/SettingPopup";
import AddNewAdmin from "../popups/AddNewAdmin";



const SideBar = ({ isSideBarOpen, setIsSideBarOpen, setSelectedComponent }) => {
  const dispatch = useDispatch();
  const {addNewAdminPopup, settingPopup} = useSelector(state => state.popup);
  const { error, message, user } = useSelector((state) => state.user);
  console.log("SIDEBAR USER:", user, "ROLE:", JSON.stringify(user?.role));

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleSelect = (name) => {
    setSelectedComponent(name);
    setIsSideBarOpen(false); // close the drawer on mobile after choosing
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(resetAuthSlice());
    }
    if (message) {
      toast.success(message);
      dispatch(resetAuthSlice());
    }
  }, [dispatch,  error, message]);

  const btnClass =
    "w-full flex items-center gap-3 px-6 py-3 text-left hover:bg-gray-800";

  return (
    <>
    <aside
      className={`${
        isSideBarOpen ? "left-0" : "-left-full"
      } fixed md:relative md:left-0 top-0 z-10 w-64 min-h-screen bg-black text-white flex flex-col transition-all duration-700`}
    >
      {/* Close button (mobile only) */}
      <button
        className="md:hidden absolute top-3 right-3"
        onClick={() => setIsSideBarOpen(false)}
      >
        <img src={closeIcon} alt="close" className="w-6 h-6" />
      </button>

      <div className="px-6 py-4 my-8">
        <img src={logo_with_title} alt="logo" />
      </div>

      <nav className="flex flex-col flex-1">
        <button className={btnClass} onClick={() => handleSelect("Dashboard")}>
          <img src={dashboardIcon} alt="dashboard" className="w-5 h-5" />
          <span>Dashboard</span>
        </button>

        <button className={btnClass} onClick={() => handleSelect("Books")}>
          <img src={bookIcon} alt="dashboard" className="w-5 h-5" />
          <span>Books</span>
        </button>

        {user?.role === "User" && (
          <button
            className={btnClass}
            onClick={() => handleSelect("My Borrowed Books")}
          >
            <img src={bookIcon} alt="borrowed" className="w-5 h-5" />
            <span>My Borrowed Books</span>
          </button>
        )}

        <button className={btnClass} onClick={() => dispatch(toggleSettingPopup())}>
          <img src={settingIcon} alt="icon" className="w-5 h-5" />
          <span>Update Credentials</span>
        </button>

        {user?.role === "Admin" && (
          <>
            <button className={btnClass} onClick={() => handleSelect("Users")}>
              <img src={usersIcon} alt="users" className="w-5 h-5" />
              <span>Users</span>
            </button>

            <button className={btnClass} onClick={() => handleSelect("Catalog")}>
              <img src={catalogIcon} alt="catalog" className="w-5 h-5" />
              <span>Catalog</span>
            </button>

            <button className={btnClass} onClick={() =>dispatch(toggleAddNewAdminPopup())}>
              <RiAdminFill className = "w-6 h-6"/>
              <span>Add New Admin</span>
            </button>
          </>
        )}
      </nav>

      <button className={`${btnClass} mb-6 py-2 font-medium text-center bg-transparent rounded-md hover:cursor-pointer flex items-center justify-center space-x-5 mx-auto w-fit`} onClick={handleLogout}>
        <img src={logoutIcon} alt="logout" className="w-5 h-5" />
        <span>Logout</span>
      </button>

      <img 
      src= {closeIcon}
      alt="icon"
      onClick={() =>setIsSideBarOpen(!isSideBarOpen)}
      className="h-fit w-fit absolute top-0 right-4 mt-4 block md:hidden"
      />


    </aside>
    {addNewAdminPopup && <AddNewAdmin /> }
     {settingPopup && <SettingPopup /> }
    </>
  );
};

export default SideBar;