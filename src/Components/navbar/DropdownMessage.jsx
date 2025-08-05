import React, { useState, useRef, useEffect } from "react";
import { MdEmail } from "react-icons/md";

const DropdownMessage = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const trigger = useRef(null);
  const dropdown = useRef(null);

  useEffect(() => {
    const clickHandler = (event) => {
      const { target } = event;
      if (!dropdown.current || !trigger.current) return;
      if (
        !dropdownOpen ||
        dropdown.current.contains(target) ||
        trigger.current.contains(target)
      )
        return;
      setDropdownOpen(false);
    };
    document.addEventListener("click", clickHandler);
    return () => document.removeEventListener("click", clickHandler);
  });

  // close if the esc key is pressed
  useEffect(() => {
    const keyHandler = (event) => {
      const { keyCode } = event;
      if (!dropdownOpen || keyCode !== 27) return;
      setDropdownOpen(false);
    };
    document.addEventListener("keydown", keyHandler);
    return () => document.removeEventListener("keydown", keyHandler);
  });


  return (
    <li className="relative">
      <span
        ref={trigger}
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="relative flex w-8 h-8 md:h-10 md:w-10  items-center justify-center rounded-full border-[0.5px] border-stroke bg-gray-100 hover:text-primary dark:border-strokedark dark:bg-meta-4 dark:text-white"
      >
        <span className="absolute -top-0.5 -right-0.5 z-1 h-2 w-2 rounded-full bg-meta-1">
          <span className="absolute -z-1 inline-flex h-full w-full animate-ping rounded-full bg-meta-1 opacity-75"></span>
        </span>
        <MdEmail className="duration-300 ease-in-out text-lg md:text-xl" />
      </span>

      {/* <!-- Dropdown Start --> */}
      <div
        ref={dropdown}
        onFocus={() => setDropdownOpen(true)}
        onBlur={() => setDropdownOpen(false)}
        className={`absolute -right-16 mt-2.5 flex py-2 w-72 flex-col rounded-sm border border-stroke transform scale-100
        transition duration-300 ease-in-out   bg-white shadow-default dark:border-strokedark dark:bg-slate-800 sm:right-0 sm:w-80 ${dropdownOpen === true ? "block" : "hidden"
          }`}
      >
        <div className="px-4 py-3">
          <h5 className="text-sm font-medium ">Messages</h5>
        </div>

        <ul className="flex h-auto flex-col overflow-y-auto">
        </ul>
      </div>
    </li>
  );
};

export default DropdownMessage;
