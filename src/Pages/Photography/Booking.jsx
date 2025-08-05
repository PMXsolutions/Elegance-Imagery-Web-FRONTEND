import React, { useEffect, useState } from "react";
// Librarie
import bg10 from "../../Assets/img/bg/elegance-bg-banner.jpg";
import bg11 from "../../Assets/img/bg/elegance-bg-circle.jpg";
import bg12 from "../../Assets/img/bg/elegance-bg-sm.jpg";
import { Link } from "react-router-dom";
import { m } from "framer-motion";
import { loadServicePrice } from "../../FetchServices/fetchAppointment";
import SecondHeader from "./Components/Header/SecondHeader";
import FooterStyle01 from "../../Components/Footers/FooterStyle01";
import Spinner from "../../Components/Spinner";

// Data

const VideoGallery = () => {
  const [isOpen, setIsOpen] = useState(null); // state for accordion

  const [services, setServices] = useState([]);
  const [loadingAvail, setLoadingAvail] = useState(false);
  useEffect(() => {
    handleFetchAppointment();
  }, []);

  const handleFetchAppointment = async () => {
    setLoadingAvail(true);
    try {
      const response = await loadServicePrice();
      setServices(response);
      setLoadingAvail(false);
      // console.log(response);
    } catch (error) {
      console.error("Error fetching services:", error);
      setLoadingAvail(false);
    }
  };

  const toggleAccordion = (index) => {
    if (isOpen === index) {
      setIsOpen(null); // Close accordion if already open
    } else {
      setIsOpen(index); // Open the clicked accordion
    }
  };

  const saveSelectedService = (serviceDetails) => {
    // Save the service to localStorage as a string
    localStorage.setItem("selectedService", JSON.stringify(serviceDetails));
    localStorage.removeItem("time");
    localStorage.removeItem("date");
  };

  return (
    <>
      {/* <SideButtons animation={false} /> */}
      {/* Header Start */}
      <SecondHeader />
      {/* Header End */}

      {/* Section Start */}
      <section className="bg-gray-50">
        <div className="">
          <ul className="">
            <div className="container mx-auto mt-8 mb-8">
              <div
                className="grid md:grid-cols-1 lg:gap-4 gap-4 xl:grid-cols-3 xl:gap-8
                            md:p-8
                            "
              >
                <div className="xl:col-span-2">
                  <div className="bg-white rounded-lg overflow-hidden shadow-md">
                    <div className="relative bg-white p-1">
                      <img
                        src={`${bg10}`} // replace with your banner image
                        alt="Service Banner"
                        className="w-full h-56 object-cover border rounded-md"
                      />
                      <img
                        src={`${bg12}`} // replace with your logo image
                        alt="Service Logo"
                        className="w-20 h-20 rounded-full absolute -bottom-10 left-4 border-4 border-black"
                      />
                    </div>
                    <div className="px-6 py-10">
                      <h2 className="text-xlg font-bold text-black">
                        Elegance Imagery
                      </h2>
                      Elegance Imagery: &nbsp; . &nbsp;
                      <a
                        href="https://www.eleganceimagery.com.au/"
                        className="hover:text-yellow-300"
                      >
                        https://www.eleganceimagery.com.au/
                      </a>
                    </div>
                  </div>

                  <div className="mt-10 rounded-lg bg-white p-4">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                      Services
                    </h3>
                    {loadingAvail && (
                      <div className="flex justify-center items-center text-center">
                        <Spinner color="#000000" />
                      </div>
                    )}
                    {services?.map((service, index) => (
                      <div key={index}>
                        <button
                          onClick={() => toggleAccordion(index)}
                          className="w-full flex justify-between items-center mb-5 rounded-lg"
                        >
                          <span className="text-md font-normal">
                            {service?.service}
                          </span>
                          <svg
                            className={`w-5 h-5 transition-transform transform ${
                              isOpen === index ? "rotate-180" : ""
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M19 9l-7 7-7-7"
                            />
                          </svg>
                        </button>
                        {isOpen === index && (
                          <m.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.5, ease: "easeOut" }}
                          >
                            {/* {service.map((detail, idx) => ( */}
                            <div
                              // key={idx}
                              className="p-2 bg-white border border-gray-600 rounded-lg mb-2"
                            >
                              <Link
                                to={"/home-booking"}
                                onClick={() => saveSelectedService(service)}
                              >
                                <span className="text-gray-700 font-normal">
                                  {service?.service}
                                </span>
                                <div className="flex gap-2 items-center">
                                  {/* <span className="text-gray-500">1 hr</span> */}
                                  <span className="text-gray-800 font-bold">
                                    ${service?.price}
                                  </span>
                                </div>
                              </Link>
                            </div>
                            {/* ))} */}
                          </m.div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="">
                  <div className=" flex justify-center md:hidden">
                    <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center">
                      <img
                        src={`${bg11}`} // replace with your small card image
                        alt="Elegance Imagery"
                        className="w-20 h-20 rounded-full mb-4"
                      />
                      <h4 className="text-lg font-semibold">
                        Elegance Imagery
                      </h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ul>
        </div>
        <br /> <br />
      </section>

      <FooterStyle01
        theme="dark"
        className="bg-[#262b35] text-slateblue overflow-visible"
      />
    </>
  );
};

export default VideoGallery;
