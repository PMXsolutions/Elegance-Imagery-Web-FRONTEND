import React, { useState, useEffect } from "react";
import { FaBars } from "react-icons/fa";
import { Link } from "react-router-dom";
import DropdownUser from "./navbar/DropdownUser";

const AdminNavbar = (props) => {
  const [hydrated, setHydrated] = useState(false); // Add a hydrated state
  useEffect(() => {
    setHydrated(true); // Mark as hydrated when the component mounts
  }, []);

  // Return null while hydrating to prevent flickering
  if (!hydrated) {
    return null;
  }

  return (
    <header
      className="sticky top-0 z-50
     flex w-full bg-white dark:bg-slate-900 dark:shadow-none"
    >
      <div className="flex flex-grow items-center justify-between py-4 px-4  md:px-6 2xl:px-11">
        <div className=" items-center gap-2 sm:gap-4 ">
          <button
            aria-controls="sidebar"
            aria-expanded={props.sidebarOpen}
            onClick={(e) => {
              e.stopPropagation();
              props.setSidebarOpen(!props.sidebarOpen);
            }}
            className="!z-50
                        md:!z-50 lg:!z-50 xl:!z-50  hidden  md:block rounded-sm border border-stroke bg-[#fafafa] p-1.5 
                         dark:border-strokedark dark:bg-slate-800 lg:hidden"
          >
            <FaBars />
          </button>
          <Link
            className="md:block hidden flex-shrink-0 lg:hidden xl:hidden"
            to="/"
          >
            {/* <img src={LogoIcon} className="w-14 rounded-full mt-2" alt="Logo" /> */}
          </Link>
        </div>

        <div className="flex items-center gap-3 2xsm:gap-7 h-7">
          {/* <!-- User Area --> */}
          <DropdownUser />
          {/* <!-- User Area --> */}
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;
