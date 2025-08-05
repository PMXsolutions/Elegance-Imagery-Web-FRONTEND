import React from "react";
import { FaChevronDown } from "react-icons/fa";
import { IoMdArrowDropdown } from "react-icons/io";
import { Link, useLocation } from "react-router-dom";

const MainLink = ({ icon, title, url, subOpen, handleClick, pathName }) => {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <li
      className={` ${
        pathname && pathname.includes(pathName) && "border-black border-l-4 "
      }`}
    >
      <span
        className={`group relative text-black flex justify-between items-center gap-2.5 text-sm rounded-sm py-2 px-4 duration-300 ease-in-out no-underline hover:no-underline ${
          pathname &&
          pathname.includes(pathName) &&
          " bg-white border text-black font-bold"
        }`}
        onClick={(e) => {
          e.preventDefault();
          handleClick?.();
        }}
      >
        {/* <Link className="flex gap-2" to={url}>
          <span>{icon}</span>
          <span>{title}</span>
        </Link> */}

        <Link
          to={url}
          className={`
            flex gap-2 items-center text-black`}
        >
          {icon}
          {title}
        </Link>
        {subOpen !== undefined && (
          <FaChevronDown
            className={`${
              subOpen ? "rotate-180 duration-300" : "duration-300 "
            }  hover:text-primary font-bold text-2xl `}
          />
        )}
      </span>
    </li>
  );
};

export default MainLink;
