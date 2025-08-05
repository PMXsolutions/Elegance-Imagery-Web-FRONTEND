import React, { useEffect, useMemo, useState } from "react";
import fileImg from "../../../Assets/img/bg/EmptyState.png";
import Spinner from "../../../Components/Spinner";
import PaginationComponent from "../../../Components/CustomPagination";
import axiosInstance from "../../../store/axiosInstance";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { Modal } from "rsuite";
import useDataStore from "../../../store/useDataStore";
import AppointmentCard from "./components/Card";
import dayjs from "dayjs";
import { MdOutlineArrowDropDown } from "react-icons/md";
import NoAptFound from "./components/NoAptFound";

const AppointmentComp = () => {
  const [loading, setLoading] = useState(false);
  const itemsPerPage = 12;
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [activeTab, setActiveTab] = useState("pending");

  const {
    appointment,
    loadingAppointment,
    fetchAppointment,
    fetchPaymentHistory,
  } = useDataStore();

  useEffect(() => {
    fetchAppointment();
  }, [fetchAppointment]);

  const [editModal, setEditModal] = useState(false);
  const [paymentModal, setPaymentModal] = useState(false);
  const [confirmModal, setConfirmModal] = useState(false);
  const [details, setDetails] = useState({});
  const [paymentDetails, setPaymentDetails] = useState({});
  const [comment, setComment] = useState(""); // To track Accept or Reject
  const [selectedAction, setSelectedAction] = useState(""); // To track Accept or Reject
  const [selectedAppointmentId, setSelectedAppointmentId] = useState(null);
  const [loadingState, setLoadingState] = useState({});

  const [loadingPay, setLoadingPay] = useState({});
  const ApprovedPayment = async (paymentId) => {
    if (!paymentId) {
      toast.error("Invalid payment ID");
      return;
    }

    setLoadingPay((prev) => ({ ...prev, [paymentId]: true })); // Start loading

    try {
      const { data } = await axiosInstance.get(
        `/Payments/approve_payment/${paymentId}?status=Successful`
      );

      toast.success(data.message || "Payment approved successfully");
      fetchPaymentHistory(); // Refresh payment data
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(
          error.response?.data?.message || "Failed to approve payment"
        );
      } else {
        toast.error("An error occurred");
      }
    } finally {
      setLoadingPay((prev) => ({ ...prev, [paymentId]: false })); // Stop loading
    }
  };

  const onViewDetail = async (id) => {
    setLoading(true);
    setEditModal(true);

    try {
      const { data } = await axiosInstance.get(
        `/Appointments/appointment_details/${id}`
      );
      setDetails({ ...data });
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message);
        toast.error(error.response?.data?.title);
      } else {
        toast.error("An error occurred");
      }
    } finally {
      setLoading(false);
    }
  };
  const onViewPayment = async (id) => {
    setLoading(true);
    setPaymentModal(true);

    try {
      const { data } = await axiosInstance.get(
        `/Appointments/get_appointment_payment?appointmentId=${id}`
      );

      setPaymentDetails({ ...data });

      // setDetails({ ...data });
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message);
        toast.error(error.response?.data?.title);
      } else {
        toast.error("An error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  const sortedAppointment = useMemo(() => {
    return (
      appointment?.sort(
        (a, b) =>
          new Date(b.appointment_DateTime).getTime() -
          new Date(a.appointment_DateTime).getTime()
      ) || []
    );
  }, [appointment]);

  const filteredAccepted = useMemo(
    () =>
      sortedAppointment?.filter(
        (appt) => appt.appointment_Status === "Accepted"
      ),
    [sortedAppointment]
  );
  const filteredPending = useMemo(
    () =>
      sortedAppointment?.filter(
        (appt) => appt.appointment_Status === "Pending"
      ),
    [sortedAppointment]
  );

  const today = useMemo(() => new Date(), []);

  const upcomingAppointments = useMemo(
    () =>
      filteredAccepted?.filter((appointment) => {
        const appointmentDateTime = new Date(appointment.appointment_DateTime);
        return appointmentDateTime > today;
      }),
    [filteredAccepted, today]
  );

  const todayAppointments = useMemo(
    () =>
      filteredAccepted?.filter((appointment) => {
        const appointmentDate = new Date(appointment.appointment_DateTime);
        return (
          appointmentDate.getDate() === today.getDate() &&
          appointmentDate.getMonth() === today.getMonth() &&
          appointmentDate.getFullYear() === today.getFullYear()
        );
      }),
    [filteredAccepted, today]
  );

  const appointmentHistory = useMemo(
    () =>
      sortedAppointment?.filter((appointment) => {
        const appointmentDate = new Date(appointment.appointment_DateTime);
        return appointmentDate < today;
      }),
    [sortedAppointment, today]
  );

  // Reset pagination when active tab changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);

  // Update total pages when filtered data changes
  useEffect(() => {
    let filteredData = [];
    switch (activeTab) {
      case "pending":
        filteredData = filteredPending;
        break;
      case "active":
        filteredData = todayAppointments;
        break;
      case "upcoming":
        filteredData = upcomingAppointments;
        break;
      case "history":
        filteredData = appointmentHistory;
        break;
      default:
        filteredData = [];
    }
    setTotalPages(Math.ceil((filteredData?.length || 0) / itemsPerPage));
  }, [
    activeTab,
    filteredPending,
    todayAppointments,
    upcomingAppointments,
    appointmentHistory,
  ]);

  const paginatedData = useMemo(() => {
    let filteredData = [];
    switch (activeTab) {
      case "pending":
        filteredData = filteredPending;
        break;
      case "active":
        filteredData = todayAppointments;
        break;
      case "upcoming":
        filteredData = upcomingAppointments;
        break;
      case "history":
        filteredData = appointmentHistory;
        break;
      default:
        filteredData = [];
    }
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredData?.slice(startIndex, startIndex + itemsPerPage) || [];
  }, [
    activeTab,
    currentPage,
    filteredPending,
    todayAppointments,
    upcomingAppointments,
    appointmentHistory,
  ]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setCurrentPage(1); // Reset to the first page when switching tabs
  };

  // Pagination Handlers
  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const openConfirmationModal = (id, action) => {
    setSelectedAppointmentId(id);
    setSelectedAction(action);
    setConfirmModal(true);
  };

  const confirmAction = async (appointmentId, action) => {
    // Set loading for the specific action and appointment
    setLoadingState((prev) => ({
      ...prev,
      [appointmentId]: action, // E.g., { 1: 'Accepted', 2: 'Rejected' }
    }));

    setConfirmModal(false);

    try {
      const { data } = await axiosInstance.get(
        `/Appointments/appointment_status/${appointmentId}?status=${action}&comment=${comment}`
      );
      toast.success(data.message);
      setComment("");
      fetchAppointment();
    } catch (error) {
      if (isAxiosError(error)) {
        setComment("");
        toast.error(error.response?.data?.message);
        toast.error(error.response?.data?.title);
      } else {
        toast.error("An error occurred");
      }
    } finally {
      // Reset loading for the specific appointment
      setLoadingState((prev) => ({
        ...prev,
        [appointmentId]: null, // Clear loading state
      }));
    }
  };

  return (
    <>
      {/* <Breadcrumb showNavigation={false} /> */}

      <div className=" py-4  flex justify-between items-center flex-wrap">
        <span className="text-lg font-bold"> Appointment</span>

        <PaginationComponent
          currentPage={currentPage}
          handleNextPage={handleNextPage}
          handlePageChange={handlePageChange}
          handlePreviousPage={handlePreviousPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
        />

        <div className="relative w-full max-w-xs">
          <label htmlFor="Tab" className="sr-only">
            Tab
          </label>

          <select
            id="Tab"
            className="appearance-none w-full h-12 pl-4 pr-10 text-sm border border-gray-300 text-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
            onChange={(e) => handleTabChange(e.target.value)}
            value={activeTab}
          >
            <option value="active">
              Active{" "}
              {todayAppointments?.length > 0
                ? `(${todayAppointments.length})`
                : ""}
            </option>
            <option value="upcoming">
              Upcoming{" "}
              {upcomingAppointments?.length > 0
                ? `(${upcomingAppointments.length})`
                : ""}
            </option>
            <option value="pending">
              Pending{" "}
              {filteredPending?.length > 0 ? `(${filteredPending.length})` : ""}
            </option>
            <option value="history">
              History{" "}
              {appointmentHistory?.length > 0
                ? `(${appointmentHistory.length})`
                : ""}
            </option>
          </select>

          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <MdOutlineArrowDropDown className="text-xl text-gray-500" />
          </div>
        </div>
      </div>

      {appointment?.length <= 0 && loadingAppointment && (
        <Spinner color="#071952" />
      )}

      {/* {!loadingAppointment && appointment?.length <= 0 && (
        <div className="flex justify-center flex-col items-center my-5 rounded py-10 space-y-2">
          <img src={fileImg} alt="file upload icon" width={200} height={300} />

        </div>
      )} */}

      {activeTab === "pending" && (
        <div className="">
          <div className="space-y-4">
            {!loadingAppointment && filteredPending?.length <= 0 && (
              <NoAptFound title="Pending Appointment" />
            )}
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {paginatedData.map((item) => (
              <AppointmentCard
                key={item.appointmentId}
                userName={item.userName}
                userEmail={item.userEmail}
                appointmentId={item.appointmentId}
                handleAcceptClick={(id, action) =>
                  openConfirmationModal(id, action)
                }
                appointment_Type={item.appointment_Type}
                appointment_Status={item.appointment_Status}
                appointment_DateTime={item.appointment_DateTime}
                onViewDetail={() => onViewDetail(item.appointmentId)}
                onViewPayment={() => onViewPayment(item.appointmentId)}
                isLoading={loadingState[item.appointmentId]}
              />
            ))}
          </div>
        </div>
      )}

      {activeTab === "active" && (
        <div className="">
          <div className="space-y-4">
            {!loadingAppointment && todayAppointments?.length <= 0 && (
              <NoAptFound title="Active Appointment" />
            )}
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {paginatedData.map((item) => (
              <AppointmentCard
                key={item.appointmentId}
                userName={item.userName}
                userEmail={item.userEmail}
                appointment_Type={item.appointment_Type}
                appointment_DateTime={item.appointment_DateTime}
                onViewDetail={() => onViewDetail(item.appointmentId)}
                onViewPayment={() => onViewPayment(item.appointmentId)}
              />
            ))}
          </div>
        </div>
      )}

      {activeTab === "upcoming" && (
        <div className="">
          <div className="space-y-4">
            {!loadingAppointment && upcomingAppointments?.length <= 0 && (
              <NoAptFound title="Upcoming Appointment" />
            )}
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {paginatedData.map((item) => (
              <AppointmentCard
                key={item.appointmentId}
                userName={item.userName}
                userEmail={item.userEmail}
                appointment_Type={item.appointment_Type}
                appointment_DateTime={item.appointment_DateTime}
                onViewDetail={() => onViewDetail(item.appointmentId)}
                onViewPayment={() => onViewPayment(item.appointmentId)}
              />
            ))}
          </div>
        </div>
      )}

      {activeTab === "history" && (
        <div className="">
          <div className="space-y-4">
            {!loadingAppointment && appointmentHistory?.length <= 0 && (
              <NoAptFound title="Appointment History" />
            )}
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {paginatedData.map((item) => (
              <AppointmentCard
                key={item.appointmentId}
                userName={item.userName}
                userEmail={item.userEmail}
                appointment_Type={item.appointment_Type}
                appointment_DateTime={item.appointment_DateTime}
                onViewDetail={() => onViewDetail(item.appointmentId)}
                onViewPayment={() => onViewPayment(item.appointmentId)}
              />
            ))}
          </div>
        </div>
      )}

      <Modal
        open={confirmModal}
        onClose={() => setConfirmModal(false)}
        backdrop="static"
        autoFocus
        size={"xs"}
      >
        <Modal.Header>
          <Modal.Title className="font-bold"></Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <p className="mb-4 font-bold">
              This appointment will be{" "}
              <span className="text-red-500">
                {selectedAction.toLowerCase()}
              </span>
              !
            </p>

            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Add a comment (optional)"
              className="w-full p-2 border border-gray-600  rounded-md"
              cols="30"
              rows="7"
            ></textarea>
            <div className="flex justify-center items-center space-x-4">
              <button
                onClick={() =>
                  confirmAction(selectedAppointmentId, selectedAction)
                }
                className="text-white bg-green-500 hover:bg-green-300 focus:ring-4 focus:ring-green-500 
          font-medium rounded-md text-md px-4 py-2 me-2 mt-2 dark:bg-green-500 dark:hover:bg-green-500 focus:outline-none
          dark:focus:ring-green-500"
              >
                {loading ? <Spinner /> : "Yes, I'm sure"}
              </button>
              <button
                onClick={() => setConfirmModal(false)}
                className="text-white bg-gray-500 hover:bg-gray-400 focus:ring-4 focus:ring-gray-500 
          font-medium rounded-md text-md px-4 py-2 me-2 mt-2 dark:bg-gray-500 dark:hover:bg-gray-500 focus:outline-none
          dark:focus:ring-gray-300"
              >
                No, cancel
              </button>
            </div>
          </div>
        </Modal.Body>
      </Modal>

      <Modal
        open={editModal}
        onClose={() => setEditModal(false)}
        backdrop="static"
        autoFocus
        size={"sm"}
      >
        <Modal.Header>
          <Modal.Title className="font-bold">Appointment Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {loading ? (
            <Spinner />
          ) : (
            <div className="">
              <tr className="text-sm truncate ...">
                <td className=" px-2 py-1  inline-flex items-center gap-1 font-bold">
                  Client Name:
                </td>
                <td className=" px-2 py-1 text-gray-700">{details.userName}</td>
              </tr>
              <tr className="text-sm truncate ...">
                <td className=" px-2 py-1  inline-flex items-center gap-1 font-bold">
                  Client Email:
                </td>
                <td className=" px-2 py-1 text-gray-700">
                  {details.userEmail}
                </td>
              </tr>
              <tr className="text-sm truncate ...">
                <td className=" px-2 py-1  inline-flex items-center gap-1 font-bold">
                  Client Phone No.:
                </td>
                <td className=" px-2 py-1 text-gray-700">
                  {details.userPhone}
                </td>
              </tr>
              <tr className="text-sm truncate ...">
                <td className=" px-2 py-1  inline-flex items-center gap-1 font-bold">
                  Appointment Type:
                </td>
                <td className=" px-2 py-1 text-gray-700">
                  {" "}
                  {details.appointment_Type}
                </td>
              </tr>
              <tr className="text-sm truncate ...">
                <td className=" px-2 py-1  inline-flex items-center gap-1 font-bold">
                  Appointment DateTime:
                </td>
                <td className=" px-2 py-1 text-gray-700">
                  {" "}
                  {dayjs(details.appointment_DateTime).format(
                    "MMMM D, YYYY h:mm A"
                  )}
                </td>
              </tr>
              <tr className="text-sm truncate ...">
                <td className=" px-2 py-1  inline-flex items-center gap-1 font-bold">
                  Appointment Description:
                </td>
                <td className=" px-2 py-1 text-gray-700">
                  {" "}
                  {details.appointment_Description}
                </td>
              </tr>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer></Modal.Footer>
      </Modal>

      <Modal
        open={paymentModal}
        onClose={() => setPaymentModal(false)}
        backdrop="static"
        autoFocus
        size={"sm"}
      >
        <Modal.Header>
          <Modal.Title className="font-bold">Payment Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {loading ? (
            <Spinner />
          ) : (
            <div className="">
              {/* Transaction ID: */}
              {/* Payment Method: */}
              <tr className="text-sm truncate ...">
                <td className=" px-2 py-1  inline-flex items-center gap-1 font-bold">
                  Client Name:
                </td>
                <td className=" px-2 py-1 text-gray-700">
                  {paymentDetails.appointment?.userName}
                </td>
              </tr>
              <tr className="text-sm truncate ...">
                <td className=" px-2 py-1  inline-flex items-center gap-1 font-bold">
                  Client Email:
                </td>
                <td className=" px-2 py-1 text-gray-700">
                  {paymentDetails.appointment?.userEmail}
                </td>
              </tr>
              <tr className="text-sm truncate ...">
                <td className=" px-2 py-1  inline-flex items-center gap-1 font-bold">
                  Payment ID:
                </td>
                <td className=" px-2 py-1 text-gray-700">
                  {paymentDetails.paymentId}
                </td>
              </tr>
              <tr className="text-sm truncate ...">
                <td className=" px-2 py-1  inline-flex items-center gap-1 font-bold">
                  Payment Description:
                </td>
                <td className=" px-2 py-1 text-gray-700">
                  {" "}
                  {paymentDetails.payment_Description}
                </td>
              </tr>
              <tr className="text-sm truncate ...">
                <td className=" px-2 py-1  inline-flex items-center gap-1 font-bold">
                  Amount:
                </td>
                <td className=" px-2 py-1 text-gray-700 font-bold text-base">
                  {"$"}
                  {paymentDetails.totalAmount}
                </td>
              </tr>
              <tr className="text-sm truncate ...">
                <td className=" px-2 py-1  inline-flex items-center gap-1 font-bold">
                  Payment Status:
                </td>
                <td className=" px-2 py-1 text-gray-700">
                  <button
                    className={`${
                      paymentDetails.paymentStatus === "Pending"
                        ? "bg-[#6226EF]/20 text-[#6226EF]"
                        : paymentDetails.paymentStatus === "Successful"
                        ? "bg-[#00B69B]/15 text-[#00B69B]"
                        : "bg-[#EF3826]/20 text-[#EF3826]"
                    } px-1.5 py-0.5 rounded`}
                  >
                    {paymentDetails.paymentStatus}
                  </button>
                </td>
              </tr>
              <tr className="text-sm truncate ...">
                <td className=" px-2 py-1  inline-flex items-center gap-1 font-bold">
                  Payment Date:
                </td>
                <td className=" px-2 py-1 text-gray-700">
                  {" "}
                  {dayjs(paymentDetails.payment_DateTime).format(
                    "MMMM D, YYYY h:mm A"
                  )}
                </td>
              </tr>
              {paymentDetails.paymentStatus === "Pending" && (
                <div className="flex gap-3 overflow-hidden py-2 cursor-pointer justify-center">
                  <button
                    onClick={() => ApprovedPayment(paymentDetails.paymentId)}
                    className="flex justify-between items-center px-4 py-2 border rounded border-green-800 bg-green-100 text-green-800 no-underline hover:no-underline"
                    disabled={loadingPay[paymentDetails.paymentId]}
                  >
                    {loadingPay[paymentDetails.paymentId] ? (
                      <Spinner />
                    ) : (
                      " Approve Payment"
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </Modal.Body>
        <Modal.Footer></Modal.Footer>
      </Modal>
    </>
  );
};

export default AppointmentComp;
