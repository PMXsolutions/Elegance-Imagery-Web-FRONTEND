import dayjs from "dayjs";
import React from "react";

const AppointCard = ({
  userName,
  userEmail,
  appointment_Type,
  appointment_DateTime,
  appointment_Status,
  onViewDetail,
  handleAcceptClick,
  appointmentId,
  isLoading,
}) => {
  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-md overflow-hidden md:max-w-2xl m-3">
      <div className="p-4 flex items-center">
        <div className="pr-4 bg-black p-2 rounded-lg text-center">
          <p className="text-4xl font-bold text-white">
            {dayjs(appointment_DateTime).format(" DD")}
          </p>

          <p className="text-sm text-white">
            {" "}
            {dayjs(appointment_DateTime).format("MMMM, YYYY")}
          </p>
        </div>
        <div className="ml-4">
          <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
            {" "}
            {dayjs(appointment_DateTime).format("h:mm A")}
          </div>
          <p className="block mt-1 text-lg leading-tight font-medium text-black">
            Client Name: {userName}
          </p>
        </div>
        <p className="mt-2 text-gray-500">Client Email: {userEmail}</p>
        <p className="mt-2 text-gray-500">
          Appointment Type: {appointment_Type}
        </p>
      </div>
    </div>
  );
};

export default AppointCard;
