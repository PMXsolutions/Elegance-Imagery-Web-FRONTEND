import React, { useEffect } from "react";
import Widget from "../../../Components/Dashboard/Widget";
import { MdCalendarMonth } from "react-icons/md";
import useDataStore from "../../../store/useDataStore";

const Dashboard = () => {
  const { appointment, fetchAppointment } = useDataStore();
  useEffect(() => {
    fetchAppointment();
  }, [fetchAppointment]);

  return (
    <div>
      {/* Card widget */}

      <div className="mt-3 grid-cols-3 grid sm:grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4">
        <Widget
          icon={<MdCalendarMonth className="h-7 w-7" />}
          title={"Appointment"}
          count={appointment.length}
        />
        {/* <Widget
          icon={<MdLocalHospital className="h-7 w-7" />}
          title={"Bookings"}
          count={0}
        />
        <Widget
          icon={<MdLocalHospital className="h-7 w-7" />}
          title={"Bookings"}
          count={0}
        />
        <Widget
          icon={<MdLocalHospital className="h-7 w-7" />}
          title={"Bookings"}
          count={0}
        /> */}
      </div>
    </div>
  );
};

export default Dashboard;
