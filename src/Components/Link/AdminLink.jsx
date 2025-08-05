import React from "react";
import { Link, useLocation } from "react-router-dom";

const AdminLink = ({ setSidebarOpen, icon, pathName, title, url }) => {
  const location = useLocation();
  const pathname = location.pathname;
  return (
    <li
      className={` ${
        pathname && pathname.includes(pathName) && "border-black border-l-4 "
      }`}
    >
      <Link
        onClick={() => setSidebarOpen(false)}
        to={url}
        className={`group relative text-black flex items-center gap-2.5 text-sm rounded-sm py-2
         px-4 duration-300 ease-in-out no-underline hover:no-underline ${
           pathname &&
           pathname.includes(pathName) &&
           " bg-white border text-black font-bold"
         }`}
      >
        {icon}
        {title}
      </Link>
    </li>
  );
};

export default AdminLink;
