import React, { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import { BsSearch } from "react-icons/bs";
import Spinner from "../../../Components/Spinner";
import dayjs from "dayjs";
import useDataStore from "../../../store/useDataStore";
import Breadcrumb from "../../../Components/label/BreadCrumb";
import { GiConfirmed } from "react-icons/gi";
import { isAxiosError } from "axios";
import axiosInstance from "../../../store/axiosInstance";
import { toast } from "react-toastify";
import { Tooltip, Whisper } from "rsuite";

const PaymentHistory = () => {
  const [searchText, setSearchText] = useState("");
  const { payment, loadingPayment, fetchPaymentHistory } = useDataStore();

  useEffect(() => {
    fetchPaymentHistory();
  }, [fetchPaymentHistory]);

  const columns = [
    { name: "Payment ID", selector: (row) => row.paymentId },
    { name: "Client Name", selector: (row) => row.appointment?.userName },
    { name: "Payment Description", selector: (row) => row.payment_Description },
    {
      name: "Amount ($)",
      selector: (row) => row.totalAmount,
      cell: (row) => (
        <span className="font-bold text-start text-dark">
          {row.totalAmount}
        </span>
      ),
    },
    {
      name: "Payment Status",
      selector: (row) => row.paymentStatus,
      cell: (row) => (
        <small
          className={`${
            row.paymentStatus === "Pending"
              ? "bg-[#6226EF]/20 text-[#6226EF]"
              : row.paymentStatus === "Successful"
              ? "bg-[#00B69B]/15 text-[#00B69B]"
              : "bg-[#EF3826]/20 text-[#EF3826]"
          } px-1.5 py-0.5 rounded`}
        >
          {row.paymentStatus}
        </small>
      ),
    },
    {
      name: "Payment Date",
      selector: (row) => row.payment_DateTime,
      cell: (row) => (
        <span className="font-bold text-start text-gray-500">
          {dayjs(row.payment_DateTime).format("D MMM, YYYY")}
        </span>
      ),
    },
    {
      name: "Actions",
      cell: (row) => (
        <>
          {row.paymentStatus === "Pending" && (
            <div className="flex gap-3 overflow-hidden cursor-pointer">
              <Whisper
                placement="top"
                controlId="control-id-hover"
                trigger="hover"
                speaker={<Tooltip>Approve Payment</Tooltip>}
              >
                <button
                  onClick={() => ApprovedPayment(row.paymentId)}
                  className="flex justify-between items-center px-4 py-2 border rounded border-brand bg-gray-100 text-brand no-underline hover:no-underline"
                  disabled={loadingState[row.paymentId]}
                >
                  {loadingState[row.paymentId] ? (
                    <Spinner />
                  ) : (
                    <GiConfirmed className="text-base text-green-400" />
                  )}
                </button>
              </Whisper>
            </div>
          )}
        </>
      ),
    },
  ];

  const [loadingState, setLoadingState] = useState({});

  const ApprovedPayment = async (paymentId) => {
    if (!paymentId) {
      toast.error("Invalid payment ID");
      return;
    }

    setLoadingState((prev) => ({ ...prev, [paymentId]: true })); // Start loading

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
      setLoadingState((prev) => ({ ...prev, [paymentId]: false })); // Stop loading
    }
  };

  const handleSearch = (event) => setSearchText(event.target.value);

  const sortedPayment =
    payment?.sort(
      (a, b) =>
        new Date(b.payment_DateTime).getTime() -
        new Date(a.payment_DateTime).getTime()
    ) || [];

  const filteredData =
    sortedPayment &&
    sortedPayment?.filter(
      (item) =>
        item?.payment_Description
          ?.toLowerCase()
          .includes(searchText.toLowerCase()) ||
        item?.paymentStatus?.toLowerCase().includes(searchText.toLowerCase()) ||
        item?.payment_DateTime?.toLowerCase().includes(searchText.toLowerCase())
      // item?.totalAmount.includes(searchText)
    );

  const ExpandableRowComponent = ({ data }) => {
    return (
      <div className="p-2 flex flex-col gap-2 text-xs">
        <div>
          <span className="font-bold">Client Name: </span>{" "}
          {data.appointment.userName}
        </div>
        <div>
          <span className="font-bold">Client Email: </span>{" "}
          {data.appointment?.userEmail}
        </div>
        <div>
          <span className="font-bold">Payment Description: </span>{" "}
          {data.payment_Description}
        </div>
        <div>
          <span className="font-bold">Transaction ID: </span>{" "}
          {data.transaction_ID}
        </div>
        <div>
          <span className="font-bold">Payment ID: </span> {data.paymentId}
        </div>
        <div>
          <span className="font-bold">Payment Method: </span>{" "}
          {data.payment_Method}
        </div>
        <div>
          <span className="font-bold">Payment Date: </span>{" "}
          {dayjs(data.payment_DateTime).format("D MMM, YYYY hh:mm A")}
        </div>
      </div>
    );
  };

  return (
    <>
      <Breadcrumb showNavigation={false} />

      <div className="mt-4">
        {payment.length <= 0 && loadingPayment && <Spinner color="#071952" />}
        {/* <div className="py-2 flex justify-between items-center flex-wrap"></div> */}
        <div className="flex flex-col md:flex-row items-center justify-between py-4">
          <div className="w-full grid md:grid-cols-1 xl:grid-cols-3 gap-4 items-center">
            <h2 className="font-bold text-lg">Payments History</h2>
            <div className="relative w-full xl:col-span-2 md:col-span-1">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <BsSearch />
              </div>
              <input
                type="text"
                id="simple-search"
                onChange={handleSearch}
                className="bg-gray-200 border border-gray-300 text-gray-900 py-2
                 text-sm rounded focus:ring-primary focus:border-primary block w-full pl-10"
                placeholder=""
              />
            </div>
          </div>
        </div>

        <DataTable
          data={filteredData}
          columns={columns}
          progressPending={loadingPayment}
          progressComponent={
            <div className="relative flex justify-center items-center p-4">
              <Spinner color="#071952" />
            </div>
          }
          pagination
          paginationPerPage={20}
          paginationTotalRows={filteredData?.length}
          expandableRows
          expandableRowsComponent={ExpandableRowComponent}
        />
      </div>
    </>
  );
};

export default PaymentHistory;
