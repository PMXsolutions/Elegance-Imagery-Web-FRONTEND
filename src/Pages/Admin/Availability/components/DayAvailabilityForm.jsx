import React from "react";
import { FaPlus, FaTimes } from "react-icons/fa";
import { MdOutlineAccessAlarm } from "react-icons/md";
import Spinner from "../../../../Components/Spinner";

const DayAvailabilityForm = ({
  availableHours,
  day,
  handleAddTimeSlot,
  handleChangeTime,
  handleDeleteTimeSlot,
}) => {
  return (
    <>
      <div className="py-4 w-full grid sm:grid-cols-1 gap-4 grid-cols-3 xl:gap-8 items-start">
        <div className="flex gap-4 items-start sm:justify-between ">
          <span>
            <MdOutlineAccessAlarm className="text-lg" />
          </span>
          <h4 className="text-lg font-bold text-black uppercase">{day}</h4>

          <button
            onClick={() => handleAddTimeSlot(day)}
            className=" tracking-tight text-gray-400 hover:text-gray-800 p-2 xl:w-[10%] text-lg border sm:block hidden"
          >
            <FaPlus />
          </button>
        </div>
        <div className="xl:col-span-2 flex items-start">
          <div className="flex justify-between flex-wrap items-center xl:w-[90%]">
            {availableHours[day] ? (
              <div className="flex flex-col gap-2 items-center">
                {availableHours[day].map((slot, index) => (
                  <div key={index} className="flex items-center gap-2">
                    {slot.loading && <Spinner />}
                    <div className="relative">
                      <input
                        type="time"
                        value={slot.startTime}
                        id="time"
                        className="bg-gray-50 border leading-none border-gray-300 text-gray-900 text-sm rounded-lg  block w-full px-2.5 py-2 "
                        min="07:00"
                        max="18:00"
                        defaultValue="00:00"
                        onChange={(e) =>
                          handleChangeTime(
                            day,
                            index,
                            "startTime",
                            slot.id,
                            e.target.value
                          )
                        }
                      />
                    </div>
                    -
                    <div className="relative">
                      <input
                        type="time"
                        value={slot.endTime}
                        id="time"
                        className="bg-gray-50 border leading-none border-gray-300 text-gray-900 text-sm rounded-lg  block w-full px-2.5 py-2 "
                        min="09:00"
                        max="18:00"
                        defaultValue="00:00"
                        onChange={(e) =>
                          handleChangeTime(
                            day,
                            index,
                            "endTime",
                            slot.id,
                            e.target.value
                          )
                        }
                      />
                    </div>
                    <button
                      title="Delete"
                      onClick={() => handleDeleteTimeSlot(day, index, slot.id)}
                      className="p-2 text-xs  text-red-500 "
                    >
                      <FaTimes />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <span className="py-1 px-2 text-black bg-gray-300 rounded">
                Unavailable
              </span>
            )}
          </div>

          <button
            onClick={() => handleAddTimeSlot(day)}
            className=" tracking-tight  rounded border text-gray-400 hover:text-gray-800 xl:w-[10%] text-lg  p-2  sm:hidden block"
          >
            <FaPlus />
          </button>
        </div>
      </div>
    </>
  );
};

export default DayAvailabilityForm;
