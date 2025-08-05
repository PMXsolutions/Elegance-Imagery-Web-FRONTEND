import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Modal } from "rsuite";
const DropdownUser = () => {
  const userData = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const trigger = useRef(null);
  const dropdown = useRef(null);

  const handleMouseEnter = () => {
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    setDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdown.current &&
        !dropdown.current.contains(event.target) &&
        trigger.current &&
        !trigger.current.contains(event.target)
      ) {
        setDropdownOpen(!dropdown);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const [logoutModal, setLogoutModal] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/admin");
  };

  return (
    <div className="relative">
      <div
        ref={trigger}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="flex items-center gap-4 cursor-pointer"
      >
        <span className="h-10 w-10 flex justify-center items-center rounded-full bg-black text-white font-bold">
          {/* Admin */}EI
        </span>
      </div>

      {dropdownOpen && (
        <div
          ref={dropdown}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="absolute right-0 top-10 flex flex-col px-2 py-2 w-44 bg-white shadow-md rounded animate__fadeInTopLeft"
        >
          <span className="text-left lg:block border-b space-y-1 py-2">
            <span className="block text-xs font-semibold capitalize text-black truncate">
              {userData.fullName}
            </span>
            <button
              className={`block text-xs text-white rounded-md
            ${
              userData?.role === "GlobalAdmin" ? "bg-slate-800 " : "bg-primary "
            }
            py-1 px-2 text-white`}
            >
              {userData?.role}
            </button>
          </span>

          <button
            onClick={() => setLogoutModal(true)}
            className="hover:bg-gray-100 text-left p-2 text-sm font-semibold text-gray-500 hover:text-primary"
          >
            Log Out
          </button>
        </div>
      )}

      <Modal
        open={logoutModal}
        onClose={() => setLogoutModal(false)}
        backdrop="static"
        autoFocus
        size={"xs"}
      >
        <Modal.Header>
          <Modal.Title className="font-bold text-sm">
            Confirm Logout
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="">
            <p className="mb-4 font-bold text-lg">
              Are you sure you want to logout?
            </p>
            <div className="flex justify-center items-center space-x-4">
              <button
                onClick={() => {
                  handleLogout();
                  setLogoutModal(false);
                }}
                className="text-white bg-red-500 hover:bg-red-300 focus:ring-4 focus:ring-red-500 
font-medium rounded-md text-md px-6 py-2 me-2 mt-2 dark:bg-red-500 dark:hover:bg-red-500 focus:outline-none
dark:focus:ring-red-500"
              >
                Confirm
              </button>

              <button
                onClick={() => setLogoutModal(false)}
                className="text-white bg-gray-500 hover:bg-gray-400 focus:ring-4 focus:ring-gray-500 
font-medium rounded-md text-md px-6 py-2 me-2 mt-2 dark:bg-gray-500 dark:hover:bg-gray-500 focus:outline-none
dark:focus:ring-gray-300"
              >
                No, Cancel
              </button>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer></Modal.Footer>
      </Modal>
    </div>
  );
};

export default DropdownUser;
