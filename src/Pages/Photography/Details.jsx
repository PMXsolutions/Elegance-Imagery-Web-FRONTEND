import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { Formik, Form } from "formik";
import { m } from "framer-motion";
import * as Yup from "yup";
import { Input } from "../../Components/Form/Form";
import Buttons from "../../Components/Button/Buttons";
import { fadeIn } from "../../Functions/GlobalAnimations";
import Summary from "../../Components/Summary";
import usePublicHttp from "../../hooks/usePublicHttp";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { Modal } from "rsuite";
import "rsuite/dist/rsuite.min.css";
import SecondHeader from "./Components/Header/SecondHeader";
import Spinner from "../../Components/Spinner";

// Extend dayjs with customParseFormat
dayjs.extend(customParseFormat);

const Details = () => {
  const selectedTime = localStorage.getItem("time");
  const selectedDate = localStorage.getItem("date");
  const selectedService = JSON.parse(localStorage.getItem("selectedService"));
  const timeIn24HourFormat = dayjs(selectedTime, "hh:mm A").format("HH:mm");
  const publicHttp = usePublicHttp();
  const appointmentDateTime = `${selectedDate}T${timeIn24HourFormat}`;
  const navigate = useNavigate();
  const [successModal, setSuccessModal] = useState(false);
  useEffect(() => {
    if (!selectedService || !selectedService.service) {
      navigate("/home-booking");
      toast.error("Select a service type");
    }
  }, [selectedService, navigate]);

  const GoHome = () => {
    navigate("/");
    localStorage.clear();
  };

  return (
    <div>
      {/* Header Start */}
      <SecondHeader />
      {/* Header End */}

      {/* Section Start */}
      <section className="bg-gray-50">
        <m.section
          className="py-[40px] overflow-hidden lg:py-[30px] md:py-[20px] sm:py-[10px]"
          {...fadeIn}
        >
          <Container>
            <h6 className="pl-16 font-normal text-black mb-4">Your details</h6>
            <Row className="justify-center">
              <Col
                xl={5}
                md={6}
                className="lg:px-[30px] md:px-[15px] sm:mb-[40px]"
              >
                <div className="p-8 border border-mediumgray lg:mt-[35px] md:p-4 bg-white shadow-md rounded-lg">
                  <Formik
                    initialValues={{
                      userName: "",
                      userEmail: "",
                      userPhone: "",
                      location: "",
                      appointment_Description: "",
                      appointment_Type: selectedService.service,
                      appointment_DateTime: appointmentDateTime,
                      servicePriceId: selectedService.servicePriceId,
                    }}
                    validationSchema={Yup.object().shape({
                      userName: Yup.string().required("Name is required."),
                      userEmail: Yup.string()
                        .email("Invalid email.")
                        .required("Email is required."),
                      userPhone: Yup.string()
                        .required("Phone number is required.")
                        .matches(
                          /^[0-9]+$/,
                          "Phone number is not valid. Must contain only digits."
                        ),
                      location: Yup.string().required("Location is required."),
                      appointment_Description: Yup.string().required(
                        "Appointment description is required."
                      ),
                    })}
                    onSubmit={async (values, actions) => {
                      try {
                        const response = await publicHttp.post(
                          "/Appointments/book_appointment",
                          values
                        );

                        if (response.status === 200) {
                          toast.success("Appointment created successfully");
                          const appointmentId =
                            response.data?.appointment?.appointmentId;

                          if (appointmentId) {
                            const paymentResponse = await publicHttp.get(
                              `/ServicePrices/make_payment?appointmentId=${appointmentId}`
                            );

                            if (paymentResponse.data.status === "Success") {
                              toast.success(paymentResponse.data.status);
                              if (paymentResponse.data.checkoutUrl) {
                                window.location.href =
                                  paymentResponse.data.checkoutUrl;
                                // setLoading1(false);
                              }
                            } else {
                              toast.error("Redirect link not found");
                              // setLoading1(false);
                            }
                          } else {
                            toast.error("Appointment ID not found");
                          }
                        }

                        actions.resetForm();
                      } catch (error) {
                        console.error("Error submitting form", error);
                        toast.error(
                          "Error creating appointment. Try again later."
                        );
                      }

                      actions.setSubmitting(false);
                    }}
                  >
                    {({ isSubmitting }) => (
                      <Form className="space-y-5">
                        <Input
                          name="userName"
                          type="text"
                          label="Full Name"
                          className="py-[13px] px-[15px] w-full border-[1px] border-solid border-[#dfdfdf] text-md leading-[initial]"
                          placeholder="Enter your full name"
                        />
                        <Input
                          name="userEmail"
                          type="email"
                          label="Email"
                          className="py-[13px] px-[15px] w-full border-[1px] border-solid border-[#dfdfdf] text-md leading-[initial]"
                          placeholder="Enter your email"
                        />
                        <Input
                          name="userPhone"
                          type="text"
                          label="Phone"
                          className="py-[13px] px-[15px] w-full border-[1px] border-solid border-[#dfdfdf] text-md leading-[initial]"
                          placeholder="Enter your phone number"
                        />
                        <Input
                          name="location"
                          type="text"
                          label="Location"
                          className="py-[13px] px-[15px] w-full border-[1px] border-solid border-[#dfdfdf] text-md leading-[initial]"
                          placeholder="Enter your address"
                        />
                        <Input
                          name="appointment_Description"
                          type="text"
                          label="Appointment Description"
                          className="py-[13px] px-[15px] w-full border-[1px] border-solid border-[#dfdfdf] text-md leading-[initial]"
                          placeholder="Enter appointment description"
                        />

                        <Buttons
                          ariaLabel="submit"
                          type="submit"
                          disabled={isSubmitting}
                          className="btn-fill btn-fancy w-full font-medium font-serif rounded-none uppercase md:mb-[15px] sm:mb-0
                          transition duration-300 
transform active:scale-95 ease-in-out"
                          themeColor="#232323"
                          color="#fff"
                          size="md"
                          title={isSubmitting ? <Spinner /> : "Proceed"}
                        />
                      </Form>
                    )}
                  </Formik>
                </div>
              </Col>
              <Col
                xl={{ span: 5, offset: 1 }}
                md={6}
                className="lg:px-[30px] md:px-[15px]"
              >
                <Summary />
              </Col>
            </Row>
          </Container>
        </m.section>
        <br />
        <br />
      </section>
      {/* Section End */}

      <Modal
        open={successModal}
        size={"xs"}
        // onHide={() => setModal(false)}
      >
        <Modal.Header>
          <Modal.Title></Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="xl:px-2 py-8 sm:px-6 ">
            <div
              className="mx-auto max-w-xl shadow-sm  
            flex flex-col items-center gap-2 bg-white
             xl:px-8 lg:px-4 py-8 sm:px-4 text-center"
            >
              <div>
                <svg
                  className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 lg:w-48 lg:h-48" // Tailwind utility classes for responsive width and height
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
              <h1 className="text-xlg font-bold">Booking Successful</h1>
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
    </div>
  );
};

export default Details;
