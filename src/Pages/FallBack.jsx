import React from "react";

const FallBack = () => {
  return (
    // <div className='flex justify-center items-center w-full h-screen'>
    //     <div className="shapes-7"></div>
    // </div>
    <div
      className="fixed  inset-0 z-[9999]  flex items-center 
        justify-center overflow-x-hidden overflow-y-auto outline-none focus:outline-none"
    >
      <div className="relative w-auto max-w-lg mx-auto">
        <div
          className="relative z-[999] flex justify-center items-center p-4  duration-500 ease-in-out bg-white
border-0  outline-none focus:outline-none"
        >
          <div className="shapes-7"></div>
        </div>
      </div>

      <div className="fixed inset-0 z-40 bg-gray-100 duration-500 ease-in-out backdrop-blur-xl opacity-80"></div>
    </div>
  );
};

export default FallBack;
