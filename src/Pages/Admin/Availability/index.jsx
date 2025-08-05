import React, { useCallback, useEffect, useState } from "react";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import DayAvailabilityForm from "./components/DayAvailabilityForm";
import Spinner from "../../../Components/Spinner";
// import SEO from "../../../constants/SEO";
import Breadcrumb from "../../../Components/label/BreadCrumb";
import useDataStore from "../../../store/useDataStore";
import axiosInstance from "../../../store/axiosInstance";

const AvailableHoursForm = () => {
  const [availableHours, setAvailableHours] = useState({});
  const [overlapErrors, setOverlapErrors] = useState({});
  const daysOfWeek = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  const { avail, loadingAvail, fetchAvailability } = useDataStore();
  useEffect(() => {
    fetchAvailability();
  }, [fetchAvailability]);

  const organizeHours = useCallback(() => {
    const hoursByDay = {};
    avail.forEach((slot) => {
      if (!hoursByDay[slot.days]) {
        hoursByDay[slot.days] = [];
      }
      hoursByDay[slot.days].push({
        id: slot.availabilityId.toString(),
        startTime: slot.fromTimeOfDay,
        endTime: slot.toTimeOfDay,
        loading: false, // Initialize with no loading
      });
    });
    setAvailableHours(hoursByDay);
  }, [avail]); // Include avail as a dependency since it is used inside the function

  useEffect(() => {
    if (avail && avail.length > 0) {
      organizeHours();
    }
  }, [avail, organizeHours]);

  const handleSubmit = async (day, newStartTime, newEndTime) => {
    try {
      // setLoading(true)
      const { data } = await axiosInstance.post(
        `/Availabilities/add_availability`,

        {
          days: day,
          fromTimeOfDay: newStartTime,
          toTimeOfDay: newEndTime,
        }
      );

      if (data.status === "Success") {
        if (data.message === "Doctor's Availability Added successfully") {
          toast.success("Availability Added successfully");
        }
        // setLoading(false);
        fetchAvailability();
      } else {
        toast.error(data.message);
        // setLoading(false)
        fetchAvailability();
      }
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message);
      }
      toast.error("Unable to add time schedule! Please try again later");
      fetchAvailability();
    }
  };

  const handleEdit = async (day, id, field, value) => {
    try {
      // Fetch the existing time slot to get the current values
      const existingTimeSlot = availableHours[day].find(
        (slot) => slot.id === id
      );

      const payload = {
        availabilityId: id,
        days: day,
        fromTimeOfDay:
          field === "startTime"
            ? value
            : existingTimeSlot && existingTimeSlot.startTime,
        toTimeOfDay:
          field === "endTime"
            ? value
            : existingTimeSlot && existingTimeSlot.endTime,
      };

      const { data } = await axiosInstance.post(
        `/Availabilities/edit/${id}`,
        payload
      );
      if (data.status === "Success") {
        if (data.message === "Doctor's Availability Edited successfully") {
          toast.success("Availability Updated successfully");
        }

        // setLoading(false);
        fetchAvailability();
      } else {
        toast.error(data.message);
        // setLoading(false)
      }
    } catch (error) {
      if (isAxiosError(error)) {
        console.log(error);

        toast.error(error.response?.data?.message);
      }
      toast.error("Unable to edit time schedule! Please try again later");
    }
  };

  const handleAddTimeSlot = (day) => {
    const lastSlot = availableHours[day]?.[availableHours[day]?.length - 1];
    const newId = `temp-${new Date().getTime()}`;

    // Calculate the start and end times for the new time slot
    const newStartTime = lastSlot ? addHour(lastSlot.endTime) : "07:00";
    const newEndTime = addHour(newStartTime);
    handleSubmit(day, newStartTime, newEndTime);

    setAvailableHours((prev) => ({
      ...prev,
      [day]: [
        ...(prev[day] || []),
        {
          id: newId,
          startTime: newStartTime,
          endTime: newEndTime,
          loading: true,
        },
      ],
    }));
  };

  const handleDeleteTimeSlot = async (day, index, id) => {
    setAvailableHours((prevHours) => ({
      ...prevHours,
      [day]: prevHours[day].filter((_, i) => i !== index),
    }));

    try {
      const { data } = await axiosInstance.post(`/Availabilities/delete/${id}`);
      if (data.status === "Success") {
        if (data.message === "Doctor's Availability removed successfully") {
          toast.success("Availability removed successfully");
        }

        fetchAvailability();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      if (isAxiosError(error)) {
        console.log(error);

        toast.error(error.response?.data?.message);
      }
      console.log(error);
      toast.error("Unable to delete time schedule! Please try again later");
    }
  };

  const addHour = (time) => {
    const [hour, minute] = time.split(":").map((str) => parseInt(str));
    const nextHour = hour === 23 ? 0 : hour + 1;
    return `${nextHour.toString().padStart(2, "0")}:${minute
      .toString()
      .padStart(2, "0")}`;
  };

  const handleChangeTime = (day, index, field, availabilityId, value) => {
    // Update the time slot in the local state
    setAvailableHours((prevHours) => ({
      ...prevHours,
      [day]: prevHours[day].map((slot, i) =>
        i === index ? { ...slot, [field]: value } : slot
      ),
    }));

    // Check for overlapping time slots
    const newStartTime =
      field === "startTime" ? value : availableHours[day][index].startTime;
    const newEndTime =
      field === "endTime" ? value : availableHours[day][index].endTime;

    // Check if endTime is greater than startTime
    if (field === "endTime" && newStartTime >= newEndTime) {
      // Reset the time slot in the local state
      setAvailableHours((prevHours) => ({
        ...prevHours,
        [day]: prevHours[day].map((slot, i) =>
          i === index
            ? { ...slot, [field]: availableHours[day][index][field] }
            : slot
        ),
      }));

      // Show error message
      toast.error("End time must be greater than start time!");
      return;
    }

    // Check for overlapping time slots
    const overlapping = availableHours[day].map((slot, i) => {
      if (i === index) return false; // Skip checking against itself
      return (
        (newStartTime >= slot.startTime && newStartTime < slot.endTime) ||
        (newEndTime > slot.startTime && newEndTime <= slot.endTime) ||
        (newStartTime <= slot.startTime && newEndTime >= slot.endTime)
      );
    });

    // Update overlapErrors state
    setOverlapErrors((prevErrors) => ({
      ...prevErrors,
      [day]: overlapping,
    }));

    // If any overlap, return without editing
    if (overlapping.includes(true)) {
      // Show error message
      toast.error("Overlapping time slots not allowed!");
      return;
    }

    // If no overlaps and endTime is greater than startTime, proceed with the edit
    handleEdit(day, availabilityId, field, value);
  };

  return (
    <>
      <Breadcrumb showNavigation={false} />

      <div className="flex justify-between items-center flex-wrap py-4">
        <h2 className="font-bold text-lg text-black w-auto">Availability</h2>
      </div>
      <div className="bg-white py-2 px-2 max-w-5xl ">
        <div className=" mx-auto  space-y-4 p-2  overflow-hidden">
          {avail.length <= 0 && loadingAvail && <Spinner color="#071952" />}
          <div className="space-y-1  items-center  rounded-md">
            <div className="bg-gray-200 text-center p-2 flex justify-between items-center text-base xl:text-lg font-semibold rounded-t-md ">
              <span className="uppercase text-black">
                Add your availability & Schedule
              </span>{" "}
            </div>
          </div>
          <div className="py-4 rounded-lg divide-y divide-gray-100 relative">
            <span className="bg-gray-200 rounded absolute top-0 right-0 p-2  text-xs font-bold">
              Add Time Slot using the plus button(+)
            </span>
            <div className="py-4 w-full xl:grid grid-cols-1 gap-4 xl:grid-cols-3 xl:gap-8 items-start hidden ">
              <div className="flex gap-4 items-center justify-between xl:justify-start">
                <span>-</span>

                <h4 className="text-base font-bold text-black uppercase">
                  Days
                </h4>
              </div>
              <div className="xl:col-span-2 flex items-start">
                <h4 className="text-base font-bold text-black uppercase">
                  Time Slots
                </h4>
              </div>
            </div>
            {daysOfWeek.map((day, index) => (
              <DayAvailabilityForm
                key={index}
                availableHours={availableHours}
                day={day}
                handleAddTimeSlot={handleAddTimeSlot}
                handleChangeTime={handleChangeTime}
                handleDeleteTimeSlot={handleDeleteTimeSlot}
                index={index}
                overlapErrors={overlapErrors}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default AvailableHoursForm;
