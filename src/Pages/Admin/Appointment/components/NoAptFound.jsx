import React from "react";

const NoAptFound = ({ title }) => {
  return (
    <article className="flex flex-col items-center bg-white border mb-4 border-gray-200 shadow md:flex-row  ">
      <div className="flex flex-1 flex-col justify-between w-full">
        <div className="border-s border-gray-900/10 p-4 sm:border-l-transparent flex justify-center items-center sm:p-6 space-y-3">
          <span>No {title} </span>
        </div>
      </div>
    </article>
  );
};

export default NoAptFound;
