import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Modal } from "rsuite";

const CancelPayment = () => {
  const navigate = useNavigate();
  const [cancelModal, setCancelModal] = useState(true);

  const GoHome = () => {
    navigate("/");
    localStorage.clear();
  };

  return (
    <>
      <Modal
        open={cancelModal}
        size={"sm"}
        // onHide={() => setModal(false)}
      >
        <Modal.Header>
          <Modal.Title></Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="px-2 py-8 sm:px-6 ">
            <div className="mx-auto max-w-xl shadow-sm  flex flex-col items-center gap-2 bg-white lg:px-10 px-4 py-8 sm:px-6 text-center">
              <div>
                {/* <img src="/congrats.svg" alt="" className="w-28" /> */}

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  x="0px"
                  y="0px"
                  width="80"
                  height="80"
                  viewBox="0 0 48 48"
                >
                  <path
                    fill="#f44336"
                    d="M44,24c0,11.045-8.955,20-20,20S4,35.045,4,24S12.955,4,24,4S44,12.955,44,24z"
                  ></path>
                  <path
                    fill="#fff"
                    d="M29.656,15.516l2.828,2.828l-14.14,14.14l-2.828-2.828L29.656,15.516z"
                  ></path>
                  <path
                    fill="#fff"
                    d="M32.484,29.656l-2.828,2.828l-14.14-14.14l2.828-2.828L32.484,29.656z"
                  ></path>
                </svg>
              </div>
              <h1 className="xl:text-[35px] md:text-[25px] font-medium">
                Payment Cancelled
              </h1>

              <div className="w-full mt-4">
                <button
                  onClick={GoHome}
                  className="text-white bg-black hover:bg-gray-800 focus:ring-4 focus:ring-black 
font-medium rounded-md text-md px-4 py-2.5 me-2 mt-2 dark:bg-black dark:hover:bg-black focus:outline-none
dark:focus:ring-gray-600"
                >
                  Return to Home
                </button>
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default CancelPayment;
