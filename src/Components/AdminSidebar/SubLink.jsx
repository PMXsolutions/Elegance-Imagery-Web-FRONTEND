import { ChevronRight } from "lucide-react";
import React, { FC } from "react";
import { Link, useLocation } from "react-router-dom";

const SubLink = ({ link, title }) => {
  const location = useLocation();
  const pathname = location.pathname;
  return (
    <li className={`duration-500 flex gap-1 items-center`}>
      <span>
        <ChevronRight className=" text-gray-600 text-sm " size={15} />
      </span>

      <Link
        to={link}
        className={` text-xs py-2 duration-300 text-gray-500 ease-in-out hover:bg-white  ${
          pathname && pathname === link && " bg-white text-black  font-semibold"
        }`}
      >
        {title}
      </Link>
    </li>
  );
};

export default SubLink;
