import React, { useState, useEffect } from "react";
import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";
import isToday from "dayjs/plugin/isToday";
import utc from "dayjs/plugin/utc"; // Required for timezone plugin
import timezone from "dayjs/plugin/timezone"; // Import the timezone plugin
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Summary from "../../Components/Summary";
import Spinner from "../../Components/Spinner";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import NotAvailable from "./Components/AppointNotFound";
import { m } from "framer-motion";
import {
  loadAvailability,
  loadServicePrice,
} from "../../FetchServices/fetchAppointment";
import SecondHeader from "./Components/Header/SecondHeader";
import FooterStyle01 from "../../Components/Footers/FooterStyle01";
import { Helmet } from "react-helmet";
import { publicHttp } from "../../api/http";

dayjs.extend(utc); // Extend dayjs with UTC
dayjs.extend(timezone); // Extend dayjs with timezone

dayjs.extend(advancedFormat);
dayjs.extend(isToday);

const BookingComponent = () => {
  const navigate = useNavigate();
  // const selectedService = JSON.parse(localStorage.getItem("selectedService"));
  const [currentMonth, setCurrentMonth] = useState(dayjs());
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedTimezone, setSelectedTimezone] = useState("");

  const [avail, setAvail] = useState([]);
  useEffect(() => {
    handleFetchAppointment();
  }, []);

  const [loadingAvail, setLoadingAvail] = useState(false);

  const handleFetchAppointment = async () => {
    setLoadingAvail(true);
    try {
      const response = await loadAvailability();
      setAvail(response);
      setLoadingAvail(false);
      // console.log(response);
    } catch (error) {
      console.error("Error fetching availabilities:", error);
      setLoadingAvail(false);
    }
  };

  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    handleFetchServices();
  }, []);

  useEffect(() => {
    // Set the default selected service when services are loaded
    if (services.length > 0) {
      const defaultService = services[0];
      setSelectedService(defaultService);
      saveSelectedService(defaultService); // Call your save function with the default service
    }
  }, [services]);

  const handleFetchServices = async () => {
    setLoadingAvail(true);
    try {
      const response = await loadServicePrice();
      setServices(response);
      setLoadingAvail(false);
      // console.log(response);
    } catch (error) {
      // console.error("Error fetching services:", error);
      setLoadingAvail(false);
    }
  };

  const [times, setTimes] = useState([]);

  const daysOfWeek = ["S", "M", "T", "W", "T", "F", "S"];

  // const splitTimeIntervals = (startTime, endTime) => {
  //   const intervals = [];
  //   const startDate = new Date(`2000-01-01T${startTime}`);
  //   const endDate = new Date(`2000-01-01T${endTime}`);

  //   // Iterate over the time range with 30-minute intervals
  //   while (startDate <= endDate) {
  //     intervals.push(
  //       startDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  //     );
  //     startDate.setMinutes(startDate.getMinutes() + 30);
  //   }

  //   return intervals;
  // };
  const formatTimeTo12Hour = (time24) => {
    const [hourStr, minuteStr] = time24.split(":");
    let hour = parseInt(hourStr, 10);
    const minute = minuteStr;
    const ampm = hour >= 12 ? "PM" : "AM";

    hour = hour % 12 || 12; // Convert 0 to 12
    return `${hour}:${minute} ${ampm}`;
  };

  const handleDateClick = (day) => {
    // Find availability for the selected day
    const availabilityForSelectedDay = avail?.filter(
      (appt) => appt.days === dayjs(day).format("dddd")
    );

    // // console.log(availableTimes);
    // const allTimeSlots = [];

    // // Iterate over each filtered appointment
    // availabilityForSelectedDay.forEach((appointment) => {
    //   // Split the time range into 30-minute intervals
    //   const timeSlots = splitTimeIntervals(
    //     appointment.fromTimeOfDay,
    //     appointment.toTimeOfDay
    //   );
    //   allTimeSlots.push(...timeSlots);
    // });
    // setTimes(allTimeSlots);
    const timeSlots = availabilityForSelectedDay.map((appointment) => {
      const fromFormatted = formatTimeTo12Hour(appointment.fromTimeOfDay);
      const toFormatted = formatTimeTo12Hour(appointment.toTimeOfDay);
      return `${fromFormatted} - ${toFormatted}`;
    });

    setTimes(timeSlots);

    localStorage.setItem("date", day);
    const formattedDate = dayjs(day).format("dddd D MMMM YYYY"); // Format the date
    setSelectedDate(formattedDate); // Save the formatted date to state
  };

  const selectDate = localStorage.getItem("date");

  // Handle Time Selection
  // const handleTimeSelection = (time) => {
  //   const selectedDateTime = dayjs(`${selectedDate} ${time}`); // Combine date and time
  //   const now = dayjs(); // Current date and time

  //   if (selectedDateTime < now) {
  //     // If the selected date and time is in the past
  //     toast.error("Selected time is in the past. Please choose a future time."); // Display error message
  //     return; // Exit the function without proceeding
  //   }

  //   localStorage.setItem("time", time); // Save the time to local storage
  //   setSelectedTime(time); // Set the selected time in state
  //   const timeIn24HourFormat = dayjs(selectedDateTime, "hh:mm A").format(
  //     "HH:mm"
  //   );
  //   const appointmentDateTime = `${selectDate}T${timeIn24HourFormat}`;

  //   // navigate("/home-details");
  // };

  const handleTimeSelection = async (time) => {
    const [startTime, endTime] = time.split(" - ");
    const [timeg, anch] = startTime.split(" ");

    const selectedDateTime = dayjs(`${selectedDate} ${timeg}`); // Combine date and time
    // console.log(selectedDateTime);
    const now = dayjs(); // Current date and time

    if (selectedDateTime < now) {
      toast.error("Selected time is in the past. Please choose a future time.");
      return;
    }

    localStorage.setItem("time", time);
    setSelectedTime(time);

    const timeIn24HourFormat = dayjs(selectedDateTime, "hh:mm A").format(
      "HH:mm"
    );
    // console.log(timeIn24HourFormat);

    const appointmentDateTime = `${selectDate}T${timeIn24HourFormat}:00.000Z`;
    try {
      const { data } = await publicHttp.get(
        `/Appointments/confirm_time?dateTime=${appointmentDateTime}`
      );

      toast.success(data.message);
      navigate("/home-details"); // Navigate **only** if the request is successful
    } catch (error) {
      if (error.response?.data) {
        toast.error(error.response.data.message);
        toast.error(error.response.data.title);
      } else {
        toast.error("An error occurred");
      }
    }
  };

  // Handle previous and next month navigation
  const handlePrevMonth = () => {
    setCurrentMonth((prevMonth) => dayjs(prevMonth).subtract(1, "month")); // Make sure it's a dayjs object
  };

  // Handle next month
  const handleNextMonth = () => {
    setCurrentMonth((prevMonth) => dayjs(prevMonth).add(1, "month")); // Make sure it's a dayjs object
  };

  const firstDayOfMonth = currentMonth.startOf("month");

  // Get the weekday index of the first day of the month (0 for Sunday, 1 for Monday, etc.)
  const startDayOfWeek = firstDayOfMonth.day();

  // Get the number of days in the month
  const daysInMonth = firstDayOfMonth.daysInMonth();

  const daysArray = [];

  // Fill up empty spaces with faded dates for the previous month
  for (let i = 0; i < startDayOfWeek; i++) {
    const previousMonthDay = firstDayOfMonth.subtract(
      startDayOfWeek - i,
      "day"
    );
    daysArray.push(previousMonthDay.format("YYYY-MM-DD"));
  }

  // Populate the days of the current month
  for (let i = 1; i <= daysInMonth; i++) {
    const dayOfMonth = firstDayOfMonth.date(i);
    daysArray.push(dayOfMonth.format("YYYY-MM-DD"));
  }

  // Fill up remaining days with faded dates for the next month
  const remainingDays =
    daysArray.length > 35 ? 42 - daysArray.length : 35 - daysArray.length;

  for (let i = 0; i < remainingDays; i++) {
    const nextMonthDay = firstDayOfMonth.add(daysInMonth + i, "day");
    daysArray.push(nextMonthDay.format("YYYY-MM-DD"));
  }

  const timeZones = [
    { name: "Australia – Sydney", zone: "Australia/Sydney" },
    { name: "Australia – Canberra", zone: "Australia/Canberra" },
    { name: "USA – New York", zone: "America/New_York" },
    { name: "UK – London", zone: "Europe/London" },
    { name: "Nigeria – Lagos", zone: "Africa/Lagos" },
    { name: "India – Kolkata", zone: "Asia/Kolkata" },
    { name: "Japan – Tokyo", zone: "Asia/Tokyo" },
    { name: "Brazil – Sao Paulo", zone: "America/Sao_Paulo" },
    { name: "China – Shanghai", zone: "Asia/Shanghai" },
    { name: "Russia – Moscow", zone: "Europe/Moscow" },
    { name: "South Africa – Johannesburg", zone: "Africa/Johannesburg" },
  ];

  // Get current time in 12-hour format in a specific time zone
  const getCurrentTimeInTimeZone = (zone) => {
    try {
      return dayjs().tz(zone).format("hh:mm A"); // 12-hour format with AM/PM
    } catch (error) {
      console.error("Invalid time zone:", zone, error);
      return "Invalid time zone"; // Fallback in case of an error
    }
  };

  const saveSelectedService = (serviceDetails) => {
    // Save the service to localStorage as a string
    localStorage.setItem("selectedService", JSON.stringify(serviceDetails));
    // localStorage.removeItem("time");
    // localStorage.removeItem("date");
  };

  return (
    <>
      <Helmet>
        <title>Book Your Session | Elegance Imagery</title>
        <meta
          name="description"
          content="Easily book your next photography session with Elegance Imagery. Choose from our range of services, select a date, and let our talented photographers capture your special moments."
        />
        <meta
          name="keywords"
          content="book photography session, photography booking, schedule photoshoot, professional photographer, portrait photography booking"
        />
        <meta
          property="og:title"
          content="Book Your Session | Elegance Imagery"
        />
        <meta
          property="og:description"
          content="Secure your spot with Elegance Imagery today! Our easy-to-use booking system allows you to schedule your photography session and choose the services that best suit your needs."
        />
        <meta
          property="og:url"
          content="https://www.eleganceimagery.com.au/home-booking"
        />
        <meta property="og:type" content="website" />
        <meta name="robots" content="index, follow" />{" "}
        {/* Directs search engines to index the page */}
        <meta property="og:site_name" content="Elegance Imagery" />{" "}
        {/* Optional: Adds the site name */}
        <meta property="og:locale" content="en_US" />
      </Helmet>

      {/* Header Start */}
      <SecondHeader />
      {/* Header End */}

      {/* Section Start */}
      <section className="bg-gray-50">
        <div className="">
          <ul className="">
            <div className="container mx-auto p-4 min-h-screen">
              <h3 className="text-md font-semibold">Select Date</h3>
              <div className="grid gap-8 grid-cols-2 md:grid-cols-1 xl:grid-cols-3 xl:gap-8">
                <div className="xl:col-span-2 bg-white shadow-md border rounded-xl p-4">
                  {loadingAvail && (
                    <div className="flex gap-2 justify-center items-center text-center">
                      <Spinner color="#000000" /> Please wait...
                    </div>
                  )}
                  {!loadingAvail && avail?.length === 0 && (
                    <m.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    >
                      <NotAvailable />
                    </m.div>
                  )}

                  {!avail && (
                    <m.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    >
                      <NotAvailable />
                    </m.div>
                  )}
                  {!loadingAvail && avail?.length > 0 && (
                    <m.div
                      className="grid xs:grid-cols-1 gap-4 xl:grid-cols-2 xl:gap-8"
                      initial={{ opacity: 0, y: 20 }} // Initial state: transparent and slightly below
                      animate={{ opacity: 1, y: 0 }} // Animate to fully visible and in place
                      transition={{ duration: 0.9, ease: "easeOut" }} // Animation duration and easing
                    >
                      {/* <div className="grid xs:grid-cols-1 gap-4 xl:grid-cols-2 xl:gap-8"> */}
                      <div className="">
                        <div className="mb-4">
                          <label className="block font-normal text-black">
                            Select Service
                          </label>
                          <select
                            onChange={(e) => {
                              const selectedService = services.find(
                                (service) => service.service === e.target.value
                              );
                              setSelectedService(selectedService);
                              if (selectedService) {
                                saveSelectedService(selectedService);
                              }
                            }}
                            value={
                              selectedService ? selectedService.service : ""
                            }
                            className="mt-1 text-black block w-full border border-gray-500 rounded-lg py-3 px-2"
                          >
                            {services.map((service, index) => (
                              <option
                                key={index}
                                value={service.service}
                                className="bg-black text-white"
                              >
                                {service.service} ${service.price}
                              </option>
                            ))}
                          </select>
                        </div>
                        {/* Calendar */}
                        <div className="mb-4">
                          <div className="flex justify-between items-center mb-4">
                            <span className="text-black">
                              {currentMonth.format("MMMM YYYY")}
                            </span>
                            <div className="flex gap-5">
                              <button
                                className="p-2  rounded-md bg-gray-300 transition duration-300 transform active:scale-95 ease-in-out"
                                onClick={handlePrevMonth}
                              >
                                <MdChevronLeft className="text-gray-600" />
                              </button>
                              <button
                                className="p-2 rounded-md bg-gray-300 transition duration-300 transform active:scale-95 ease-in-out"
                                onClick={handleNextMonth}
                              >
                                <MdChevronRight className="text-gray-600" />
                              </button>
                            </div>
                          </div>

                          {/* Days of the week */}
                          <div className="grid grid-cols-7 gap-1 mb-1">
                            {daysOfWeek.map((day) => (
                              <div
                                key={day}
                                className="text-center font-normal text-black"
                              >
                                {day}
                              </div>
                            ))}
                          </div>

                          {/* Days of the month */}
                          <div className="grid grid-cols-7 gap-2 mx-auto items-center justify-evenly text-black">
                            {daysArray.map((day, i) => {
                              const isPast = dayjs(day).isBefore(
                                dayjs(),
                                "day"
                              ); // Check if the day is in the past
                              // const isSelected =
                              const isSelected =
                                selectedDate &&
                                dayjs(selectedDate).isSame(day, "day");
                              const isToday =
                                day === dayjs().format("YYYY-MM-DD");

                              const isAvailable = avail?.some(
                                (appt) =>
                                  appt.days === dayjs(day).format("dddd")
                              );

                              return (
                                <button
                                  key={i}
                                  onClick={
                                    !isPast ? () => handleDateClick(day) : null
                                  } // Disable onClick for past days
                                  className={`calendar-day border p-2 rounded-lg text-center h-12 rounded-ss-2xl hover:bg-gray-200 rounded-ee-2xl flex font-bold items-center cursor-pointer justify-center px-1 text-xs transform transition duration-700
                                ${
                                  isSelected
                                    ? "bg-black text-white" // Selected day styles
                                    : isToday
                                    ? "bg-gray-300 text-black" // Today styles
                                    : isPast
                                    ? "text-gray-400 cursor-not-allowed" // Non-selectable past day styles
                                    : isAvailable
                                    ? "bg-green-200 text-black" // Available day styles
                                    : "line-through text-black" // Unavailable day styles (strike-through)
                                }`}
                                  disabled={isPast || !isAvailable} // Disable the button for past days
                                >
                                  <span
                                    className={`${
                                      isPast ? "line-through text-black" : ""
                                    }`}
                                  >
                                    {dayjs(day).format("D")}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Time zone */}
                        <div>
                          <label className="block font-normal text-black">
                            Time zone
                          </label>
                          <select
                            value={selectedTimezone}
                            onChange={(e) =>
                              setSelectedTimezone(e.target.value)
                            }
                            className="mt-1 text-black block w-full border border-gray-500 rounded-lg py-3 px-2"
                          >
                            {timeZones.map((tz, index) => (
                              <option
                                key={index}
                                value={tz.zone}
                                className="bg-black text-white"
                              >
                                {tz.name}{" "}
                                {selectedTimezone !== tz.zone &&
                                  `(${getCurrentTimeInTimeZone(tz.zone)})`}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                      <div>
                        <div className="font-normal text-black py-2">
                          {selectedDate}
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          {times?.length === 0 ? ( // Check if times array is empty
                            <div className="text-black font-block text-center col-span-2">
                              Please select available date..
                            </div>
                          ) : (
                            times.map((time, index) => (
                              <m.button
                                key={index}
                                onClick={() => handleTimeSelection(time)}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                  duration: 0.9,
                                  ease: "easeOut",
                                  delay: index * 0.1,
                                }} // Stagger effect
                                className={`p-2 border rounded-lg transform transition duration-700 ${
                                  selectedTime === time
                                    ? "bg-black text-white"
                                    : "bg-white text-black"
                                }`}
                              >
                                {time}
                              </m.button>
                            ))
                          )}
                        </div>
                      </div>
                    </m.div>
                  )}
                </div>
                <div className="">
                  <Summary />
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

export default BookingComponent;
