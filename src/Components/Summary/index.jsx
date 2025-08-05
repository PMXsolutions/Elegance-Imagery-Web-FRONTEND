import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import { m } from "framer-motion";
// import bg11 from "../../Assets/img/bg/elegance-bg-circle.jpg";
import bg11 from "../../Assets/img/bg/e.jpg";
import dayjs from "dayjs";

function Summary() {
  const selectedTime = localStorage.getItem("time");
  const selectedDate = localStorage.getItem("date");
  const selectedService = localStorage.getItem("selectedService");
  const parsedService = selectedService ? JSON.parse(selectedService) : null;
  const [isExpanded, setIsExpanded] = useState(false);
  const formattedDate =
    selectedDate && dayjs(selectedDate).isValid()
      ? dayjs(selectedDate).format("dddd D MMMM YYYY")
      : "";

  const handleToggle = () => {
    setIsExpanded(!isExpanded);
  };

  // const addHourToTime = (time) => {
  //   if (!time) {
  //     console.error("Error: Time is undefined.");
  //     return ""; // Return a fallback message or default value
  //   }
  //   const timeParts = time?.split(":");
  //   const date = new Date();
  //   date.setHours(parseInt(timeParts[0], 10), parseInt(timeParts[1], 10));

  //   // Add 1 hour
  //   date.setHours(date.getHours() + 1);

  //   // Format the new time
  //   return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  // };

  const addHourToTime = (time) => {
    if (!time) {
      console.error("Error: Time is undefined.");
      return ""; // Return a fallback message or default value
    }

    // Split the time into components (e.g., "1:30 PM" -> ["1:30", "PM"])
    const [timePart, modifier] = time.split(" ");
    const [hours, minutes] = timePart.split(":").map(Number);

    // Convert to 24-hour format
    let parsedHours = hours;
    if (modifier?.toUpperCase() === "PM" && hours !== 12) {
      parsedHours += 12;
    } else if (modifier?.toUpperCase() === "AM" && hours === 12) {
      parsedHours = 0;
    }

    // Create a Date object with the current date and specified time
    const date = new Date();
    date.setHours(parsedHours, minutes, 0, 0);

    // Add 1 hour
    date.setHours(date.getHours() + 1);

    // Format the time back to 12-hour format with AM/PM
    return date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const endTime = addHourToTime(selectedTime);

  return (
    <div className="">
      <div className="flex flex-col gap-4">
        {/* Elegance Imagery Card */}
        <div className="bg-white md:hidden p-6 shadow-md rounded-lg flex flex-col items-center">
          <img
            src={`${bg11}`}
            alt="Elegance Imagery"
            className="w-20 h-20 rounded-full border mb-4"
          />
          <h4 className="text-lg font-bold text-black">Elegance Imagery</h4>
        </div>

        {/* Summary */}
        <div className="bg-white md:hidden p-6 shadow-md rounded-lg">
          <h4 className="text-lg font-bold text-black">Summary</h4>
          <div className="mt-4">
            <div className="font-bold text-black">{selectedTime}</div>
            <div className="text-sm font-normal">{formattedDate}</div>

            <div className="flex justify-between mt-2 text-black">
              <span>{parsedService?.service}</span>
              <span>${parsedService?.price}</span>
            </div>
            {/* <div className=" mt-2">
              <span>1 hr</span>
              <span> with Elegance Imagery</span>
            </div> */}
            <div className="flex justify-between mt-4 text-black">
              <span className="font-bold">Total to pay</span>
              <span className="font-bold">${parsedService?.price}</span>
            </div>
          </div>
        </div>

        <div className="bg-white hidden xs:block sm:block md:block lg:hidden xl:hidden px-4 py-3 shadow-md rounded-tl-lg rounded-tr-lg fixed inset-x-0 bottom-0 md:mb-0 md:mt-0 md:p-4 md:shadow-md">
          <div className=" ">
            <div className="flex gap-2 items-start  text-sm">
              <h4 className="text-md font-normal text-black">
                ${parsedService?.price}
              </h4>
              <button onClick={handleToggle}>
                {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
              </button>
            </div>
            <div className="text-sm">
              <span> {parsedService?.service}</span>
              {/* <span>1 hr</span> */}
            </div>
          </div>
          <m.div
            initial={{ height: 0, opacity: 0 }}
            animate={
              isExpanded
                ? { height: "auto", opacity: 1 }
                : { height: 0, opacity: 0 }
            }
            transition={{ duration: 1 }} // Adjust duration for a smoother effect
            style={{ overflow: "hidden" }}
          >
            {isExpanded && (
              <div className="mt-4">
                <div className="font-bold text-black">
                  {selectedTime} - {endTime}
                </div>
                <div className="text-sm font-normal">{selectedDate}</div>
                <div className="flex justify-between mt-3 text-black">
                  <span className="font-normal text-md">
                    {parsedService?.service}
                  </span>
                  <span className="font-normal text-md">
                    ${parsedService?.price}
                  </span>
                </div>
                <div className="mt-2">
                  {/* <span>1 hr</span> */}
                  <span> with Elegance Imagery</span>
                </div>
                <div className="flex justify-between mt-4 text-black">
                  <span className="font-bold">Total to pay</span>
                  <span className="font-bold">${parsedService?.price}</span>
                </div>
              </div>
            )}
          </m.div>
        </div>
      </div>
    </div>
  );
}

export default Summary;
