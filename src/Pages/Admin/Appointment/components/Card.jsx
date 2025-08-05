import dayjs from "dayjs";
import React from "react";
import Spinner from "../../../../Components/Spinner";
import {
  FiCalendar,
  FiClock,
  FiUser,
  FiMail,
  FiTag,
  FiEye,
} from "react-icons/fi";
import { FaAlipay } from "react-icons/fa";

const AppointmentCard = ({
  userName,
  userEmail,
  appointment_Type,
  appointment_DateTime,
  appointment_Status,
  onViewDetail,
  onViewPayment,
  handleAcceptClick,
  appointmentId,
  isLoading,
}) => {
  return (
    <div className="mx-auto bg-white  w-full  rounded-xl shadow-md overflow-hidden m-3">
      <div className="flex flex-col px-4 py-4 gap-4">
        {/* Date Section */}
        <div className="bg-gray-800 p-4 rounded-lg text-center w-full ">
          <FiCalendar className="text-white text-xl mx-auto mb-1" />
          <span className="text-[40px] font-bold text-white">
            {dayjs(appointment_DateTime).format("DD")}
          </span>
          <span className="text-sm text-white block">
            {dayjs(appointment_DateTime).format("MMMM, YYYY")}
          </span>
        </div>

        {/* Content Section */}
        <div className="flex-1">
          <div className="flex items-center text-sky-600  font-semibold mb-1 gap-1">
            <FiClock />
            {dayjs(appointment_DateTime).format("h:mm A")}
          </div>

          <div className="flex items-center text-black text-lg font-semibold mb-1 gap-2">
            <FiUser />
            {userName}
          </div>

          <div className="flex items-center text-gray-500 text-sm mb-1 gap-2">
            <FiMail />
            {userEmail}
          </div>

          <div className="flex items-center text-gray-700 text-sm font-medium mb-3 gap-2">
            <FiTag />
            <span className="font-semibold">{appointment_Type}</span>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-2">
            {appointment_Status === "Pending" && (
              <>
                <button
                  className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md text-white text-sm font-medium disabled:bg-green-300"
                  onClick={() => handleAcceptClick(appointmentId, "Accepted")}
                  disabled={
                    isLoading === "Accepted" || isLoading === "Rejected"
                  }
                >
                  {isLoading === "Accepted" ? <Spinner /> : "Accept"}
                </button>

                <button
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-white text-sm font-medium disabled:bg-red-300"
                  onClick={() => handleAcceptClick(appointmentId, "Rejected")}
                  disabled={
                    isLoading === "Accepted" || isLoading === "Rejected"
                  }
                >
                  {isLoading === "Rejected" ? <Spinner /> : "Reject"}
                </button>

                <button
                  className="bg-sky-700 hover:bg-sky-800 px-4 py-2 rounded-md text-white text-sm font-medium flex items-center gap-2"
                  onClick={onViewPayment}
                >
                  <FaAlipay />
                  Check Payment
                </button>
              </>
            )}

            <button
              className="bg-black hover:bg-gray-800 px-4 py-2 rounded-md text-white text-sm font-medium flex items-center gap-2"
              onClick={onViewDetail}
            >
              <FiEye />
              Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentCard;
