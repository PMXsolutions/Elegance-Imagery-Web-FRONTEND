// // PaginationComponent.js
// import React from "react";
// import ReactPaginate from "react-paginate";

// const PaginationComponent = ({ onPageChange, pageCount }) => {
//   return (
//     <ReactPaginate
//       pageCount={pageCount}
//       onPageChange={onPageChange}
//       activeClassName={"item active"}
//       breakClassName={"item break-me"}
//       breakLabel={"..."}
//       containerClassName={"pagination"}
//       disabledClassName={"disabled-page"}
//       marginPagesDisplayed={2}
//       nextClassName={"item next"}
//       nextLabel={"Next +"}
//       pageClassName={"item pagination-page"}
//       pageRangeDisplayed={2}
//       previousClassName={"item previous"}
//       previousLabel={"- Previous"}
//     />
//   );
// };

// export default PaginationComponent;

import React from "react";

const PaginationComponent = ({
  currentPage,
  setCurrentPage,
  totalPages,
  handlePreviousPage,
  handlePageChange,
  handleNextPage,
}) => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const onPreviousClick = () => {
    handlePreviousPage();
    scrollToTop();
  };

  const onNextClick = () => {
    handleNextPage();
    scrollToTop();
  };

  const onPageClick = (page) => {
    handlePageChange(page);
    scrollToTop();
  };

  const renderPageButtons = () => {
    const visiblePages = [];
    const totalVisibleButtons = 5; // Adjust as needed
    const showEllipsis = totalPages > totalVisibleButtons;

    for (let i = 1; i <= totalPages; i++) {
      const isCurrentPage = i === currentPage;

      if (
        !showEllipsis ||
        isCurrentPage ||
        Math.abs(i - currentPage) < Math.floor(totalVisibleButtons / 2)
      ) {
        visiblePages.push(i);
      }
    }

    return (
      <>
        {currentPage > 1 && (
          <li>
            <button
              onClick={onPreviousClick}
              disabled={currentPage === 1}
              className={`inline-flex size-8 items-center justify-center rounded bg-black text-gray-900 rtl:rotate-180 ${
                currentPage === 1 ? "bg-gray-200" : "bg-black text-white"
              }`}
            >
              <span className="sr-only">Prev Page</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3 w-3"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </li>
        )}

        {showEllipsis && visiblePages[0] !== 1 && (
          <span className="px-2 py-2 mx-1 text-gray-400">...</span>
        )}

        {visiblePages.map((page) => (
          <li
            key={page}
            onClick={() => onPageClick(page)}
            className={`block size-8 rounded text-center leading-8 cursor-pointer  ${
              page === currentPage
                ? "border-black bg-gray-200 font-bold"
                : "text-gray-400"
            }`}
          >
            {page}
          </li>
        ))}

        {showEllipsis &&
          visiblePages[visiblePages.length - 1] !== totalPages && (
            <span className="px-2 py-2 mx-1 text-gray-400">...</span>
          )}

        {currentPage < totalPages && (
          <li>
            <button
              onClick={onNextClick}
              disabled={currentPage === totalPages}
              className={`inline-flex size-8 items-center justify-center rounded bg-gray-500 text-gray-900 rtl:rotate-180 ${
                currentPage === totalPages
                  ? "bg-gray-200"
                  : "bg-black text-white"
              }`}
            >
              <span className="sr-only">Next Page</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-3 w-3"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </li>
        )}
      </>
    );
  };

  return (
    <ol className="flex justify-center gap-1 text-xs font-medium">
      {totalPages > 1 && renderPageButtons()}
    </ol>
  );
};

export default PaginationComponent;
