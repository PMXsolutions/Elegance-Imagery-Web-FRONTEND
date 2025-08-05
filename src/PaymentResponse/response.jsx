import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { isAxiosError } from "axios";
import { Modal } from "rsuite";
import Spinner from "../Components/Spinner";
import usePublicHttp from "../hooks/usePublicHttp";
import success from "../Assets/img/bg/success.gif";

const PaymentResponse = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [successModal, setSuccessModal] = useState(false);
  const publicHttp = usePublicHttp();
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const sessionId = searchParams.get("session_id");
    // Handle the code and state as needed
    const handleResponse = async () => {
      setModal(true);
      setLoading(true);
      try {
        const { data } = await publicHttp.get(
          `/ServicePrices/success?session_id=${sessionId}`
        );
        // console.log(data)
        if (data.status === "Success") {
          // toast.success(data.message);
          setLoading(false);
          setModal(false);
          setSuccessModal(true);
        }
      } catch (error) {
        console.log(error);
        if (isAxiosError(error)) {
          toast.error(error.response?.data?.message);
          toast.error(error.response?.data?.title);
          // console.log(error);
        } else {
          toast.error("Error Occured");
        }

        setLoading(false);
        setModal(false);
      } finally {
        setLoading(false); // Stop loading after response
        setModal(false);
      }
    };

    // Redirect to another page after handling the response URL
    handleResponse();
  }, [location.search]);

  const GoHome = () => {
    setSuccessModal(false);
    navigate("/");
    localStorage.clear();
  };

  return (
    <>
      <Modal
        open={modal}
        size={"xs"}
        // onHide={() => setModal(false)}
      >
        <Modal.Header>
          <Modal.Title></Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="flex justify-center items-center ">
            {loading && (
              <div>
                <button
                  type="button"
                  disabled={loading}
                  className="text-white bg-black hover:bg-black focus:ring-4 focus:ring-black 
font-medium rounded-md text-md px-12 py-2.5 me-2 mt-2 dark:bg-black dark:hover:bg-black focus:outline-none
dark:focus:ring-black"
                >
                  {
                    <div className="flex gap-2 text-white">
                      <Spinner /> Processing your payment....
                    </div>
                  }
                </button>
              </div>
            )}
          </div>
        </Modal.Body>
      </Modal>

      <Modal
        open={successModal}
        size={"sm"}
        // onHide={() => setModal(false)}
      >
        <Modal.Header>
          <Modal.Title></Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="px-2 py-8 sm:px-6 ">
            <div
              className="mx-auto max-w-xl shadow-sm  flex flex-col items-center
             gap-2 bg-white xl:px-10 sm:px-4 py-8 md:px-6 text-center"
            >
              <div>
                <svg
                  width="119"
                  height="120"
                  viewBox="0 0 218 219"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="109"
                    cy="109.633"
                    r="92.875"
                    stroke="#4BBA39"
                    strokeWidth="5"
                  />
                  <path
                    d="M68.125 102.82L99.5673 136.883L149.875 82.3828"
                    stroke="#4BBA39"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h1 className="xl:text-[35px] md:text-[25px] font-medium">
                Payment Complete
              </h1>
              <p className="text-sm mt-2">
                Your booking has been successfully completed. Please check your
                email for further details and confirmation.
              </p>

              <div className="w-full mt-2">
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

export default PaymentResponse;
