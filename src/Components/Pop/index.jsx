import React, { useState, useEffect } from "react";

const PopupPadding = ({ title, children, onClose }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsClosing(true);
      const timeoutId = setTimeout(() => {
        setIsClosing(false);
        onClose();
      }, 500); // Adjust the timeout duration as needed
      return () => clearTimeout(timeoutId);
    }
  }, [isOpen, onClose]);

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      {isOpen && (
        <div
          className={`fixed inset-0 z-10 p-4 flex items-center justify-center overflow-x-hidden overflow-y-auto outline-none focus:outline-none ${
            isClosing ? "closing" : ""
          }`}
        >
          <div
            className={`relative w-[400px] p-4 mx-auto shadow-2xl modal animate__zoomInDown origin-top-right transition-all duration-300 ease-in-out z-[999] ${
              isOpen ? "open" : ""
            }`}
          >
            <span
              className="absolute top-0 right-0 block w-10 h-5 -mt-2 -mr-4 text-xs text-center transform rotate-45 bg-red-500 text-white rounded shadow-md cursor-pointer"
              onClick={handleClose}
            >
              close
            </span>
            <div>
              <label className="block text-base font-semibold text-primary">
                {title}
              </label>
            </div>
            <div className="p-2 overflow-y-auto">{children}</div>
          </div>
          <div
            className={`fixed inset-0 h-screen w-screen z-[400] bg-gray-300 duration-500 ease-in-out backdrop-blur-xl opacity-80 ${
              isOpen ? "open" : ""
            }`}
            onClick={handleClose}
          ></div>
        </div>
      )}
    </>
  );
};

export default PopupPadding;
