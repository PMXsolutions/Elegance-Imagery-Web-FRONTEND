import React, { useEffect, useRef, useState } from "react";
import Breadcrumb from "../../../Components/label/BreadCrumb";
import fileImg from "../../../Assets/img/bg/EmptyState.png";
import Spinner from "../../../Components/Spinner";
import PaginationComponent from "../../../Components/CustomPagination";
import axiosInstance from "../../../store/axiosInstance";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { Modal } from "rsuite";
import useDataStore from "../../../store/useDataStore";
import ServiceCard from "./components/Card";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object().shape({
  service: Yup.string().required("Service is required"),
  prices: Yup.string().required("Price is required"),
  description: Yup.string().required("Description is required"),
});
const ServicePrice = () => {
  const [pageNumber, setPageNumber] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loading1, setLoading1] = useState(false);
  const [previews, setPreviews] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);

  const { price, loadingPrice, fetchServicePrice } = useDataStore();
  useEffect(() => {
    fetchServicePrice();
  }, [fetchServicePrice]);

  const [editModal, setEditModal] = useState(false);
  const [details, setDetails] = useState({});
  const [saveIds, setSaveIds] = useState(0);

  const handleEditReport = async (id) => {
    setLoading(true);
    setEditModal(true);

    try {
      const { data } = await axiosInstance.get(`/ServicePrices/details/${id}`);
      setDetails({ ...data });
      setLoading(false);
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message);
        toast.error(error.response?.data?.title);
        // throw error;
        setLoading(false);
      } else {
        toast.error("An error occurred");
        setLoading(false);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelReport = (id) => {
    setSaveIds(id);
    setDelModal(true);
  };

  const handleDelete = async () => {
    setLoading(true);

    try {
      const { data } = await axiosInstance.post(
        `/ServicePrices/delete/${saveIds}`
      );
      toast.success(data.message);
      setLoading(false);
      fetchServicePrice();
      setDelModal(false);
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message);
        toast.error(error.response?.data?.title);
        // throw error;
        setLoading(false);
      } else {
        toast.error("An error occurred");
        setLoading(false);
      }
    } finally {
      setLoading(false);
    }
  };

  const [addModal, setAddModal] = useState(false);
  const [delModal, setDelModal] = useState(false);

  const handleNewAddReport = () => {
    setAddModal(true);
  };

  const itemsPerPage = 12;
  const pageCount = Math.ceil(price.length / itemsPerPage);

  const pricedata = price?.sort(
    (a, b) =>
      new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime()
  );
  const displayData = pricedata.slice(
    pageNumber * itemsPerPage,
    (pageNumber + 1) * itemsPerPage
  );

  const topOfPageRef = useRef(null);

  const handlePageClick = (selectedItem) => {
    setPageNumber(selectedItem.selected);
    topOfPageRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    const { prices, service, description } = values;

    // if (selectedFiles.length === 0) {
    //   toast.info("Please select at least one image");
    //   return;
    // }

    const formData = new FormData();
    formData.append("service", service);
    formData.append("price", prices);
    formData.append("description", description);
    if (selectedFiles.length > 0) {
      formData.append("ThumbnailFile", selectedFiles[0]); // assuming single file
    }

    setLoading1(true);

    try {
      const { data } = await axiosInstance.post(
        `/ServicePrices/add_fee`,
        formData
      );
      toast.success(data.message);
      setLoading1(false);
      setAddModal(false);
      resetForm();
      setPreviews([]);
      setSelectedFiles([]);
      setSubmitting(false);
      fetchServicePrice();
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message);
        toast.error(error.response?.data?.title);
        // throw error;
      } else {
        toast.error("An error occurred");
      }
      setLoading1(false);
    } finally {
      setLoading1(false);
    }
  };

  const handleSubmitEdit = async (values, { setSubmitting }) => {
    const { service, prices, description } = values;

    // if (selectedFiles.length === 0 && !details.thumbnailUrl) {
    //   toast.info("Please select at least one image");
    //   return;
    // }

    const formData = new FormData();
    formData.append("service", service);
    formData.append("price", prices);
    formData.append("description", description);
    // Only append file if user selected a new one
    if (selectedFiles.length > 0) {
      formData.append("ThumbnailFile", selectedFiles[0]); // assuming single file
    }
    for (const key in details) {
      const value = details[key];
      if (value === null) {
        formData.append(key, ""); // Pass empty string if value is null
      } else {
        formData.append(key, value);
      }
    }

    //

    setLoading1(true);
    try {
      const { data } = await axiosInstance.post(
        `/ServicePrices/edit/${details.servicePriceId}`,
        formData
      );
      toast.success(data.message);
      setEditModal(false);
      setLoading1(false);
      setPreviews([]);
      setSelectedFiles([]);
      fetchServicePrice();
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.message);
        toast.error(error.response?.data?.title);
      } else {
        toast.error("An error occurred");
      }
    } finally {
      setLoading1(false);
      setSubmitting(false);
    }
  };

  return (
    <>
      <Breadcrumb showNavigation={false} />

      <div className="flex justify-between">
        <div
          className="flex justify-between items-center flex-wrap"
          ref={topOfPageRef}
        >
          <h2 className="font-bold text-lg text-black w-auto mt-4">
            Service & Price
          </h2>
        </div>
        <div>
          <button
            onClick={handleNewAddReport}
            className="bg-black px-6 py-2 rounded-md text-white  fornt-normal"
          >
            Add New Service
          </button>
        </div>
      </div>

      {price.length <= 0 && loadingPrice && <Spinner color="#071952" />}

      {!loadingPrice && price.length <= 0 && (
        <div className="flex justify-center flex-col items-center my-5 rounded py-10 space-y-2">
          <img src={fileImg} alt="file upload icon" width={200} height={300} />

          {/* <strong className="text-xl">No Data Available</strong> */}
        </div>
      )}
      <div className="my-5">
        <div className="grid grid-cols-3 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 ">
          {price.length > 0 &&
            displayData.map((item) => (
              <ServiceCard
                key={item.servicePriceId}
                service={item.service}
                thumbnail={item.thumbnailUrl}
                price={item.price}
                onAddReport={() => handleEditReport(item.servicePriceId)}
                onDelReport={() => handleDelReport(item.servicePriceId)}
              />
            ))}
        </div>

        {pageCount > 1 && (
          <PaginationComponent
            pageCount={pageCount}
            onPageChange={handlePageClick}
          />
        )}
        <br />
      </div>

      <Modal
        open={editModal}
        onClose={() => setEditModal(false)}
        backdrop="static"
        autoFocus
      >
        <Modal.Header>
          <Modal.Title className="font-bold">Edit Service</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {loading ? (
            <Spinner />
          ) : (
            <ServiceForm
              initialValues={{
                service: details.service || "",
                prices: details.price || "",
                description: details.description || "",
              }}
              previews={previews}
              setPreviews={setPreviews}
              selectedFiles={selectedFiles}
              setSelectedFiles={setSelectedFiles}
              loading={loading1}
              onSubmit={handleSubmitEdit}
            />
          )}
        </Modal.Body>
        <Modal.Footer></Modal.Footer>
      </Modal>

      <Modal
        open={addModal}
        onClose={() => setAddModal(false)}
        backdrop="static"
        autoFocus
      >
        <Modal.Header>
          <Modal.Title className="font-bold">Add Service</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <ServiceForm
            initialValues={{ service: "", prices: "", description: "" }}
            previews={previews}
            setPreviews={setPreviews}
            selectedFiles={selectedFiles}
            setSelectedFiles={setSelectedFiles}
            loading={loading1}
            onSubmit={handleSubmit}
          />
        </Modal.Body>
        <Modal.Footer></Modal.Footer>
      </Modal>

      <Modal
        open={delModal}
        onClose={() => setDelModal(false)}
        backdrop="static"
        autoFocus
        size={"xs"}
      >
        <Modal.Header>
          <Modal.Title className="font-bold">Delete Service</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="">
            <p className="mb-4 font-bold">
              Are you sure you want to delete this?
            </p>
            <div className="flex justify-center items-center space-x-4">
              <button
                onClick={handleDelete}
                className="text-white bg-red-500 hover:bg-red-300 focus:ring-4 focus:ring-red-500 
font-medium rounded-md text-md px-2 py-2 me-2 mt-2 dark:bg-red-500 dark:hover:bg-red-500 focus:outline-none
dark:focus:ring-red-500"
              >
                {loading ? <Spinner /> : "Yes, I'm sure"}
              </button>

              <button
                onClick={() => setDelModal(false)}
                className="text-white bg-gray-500 hover:bg-gray-400 focus:ring-4 focus:ring-gray-500 
font-medium rounded-md text-md px-2 py-2 me-2 mt-2 dark:bg-gray-500 dark:hover:bg-gray-500 focus:outline-none
dark:focus:ring-gray-300"
              >
                No, cancel
              </button>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer></Modal.Footer>
      </Modal>
    </>
  );
};

export default ServicePrice;

const ServiceForm = ({
  initialValues,
  onSubmit,
  previews,
  setPreviews,
  selectedFiles,
  setSelectedFiles,
  loading,
}) => {
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(files);
    const previews = files.map((file) => URL.createObjectURL(file));
    setPreviews(previews);
  };

  const handleRemove = (index) => {
    const updatedFiles = [...selectedFiles];
    const updatedPreviews = [...previews];
    updatedFiles.splice(index, 1);
    updatedPreviews.splice(index, 1);
    setSelectedFiles(updatedFiles);
    setPreviews(updatedPreviews);
  };

  return (
    <Formik
      initialValues={initialValues}
      enableReinitialize
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({ isSubmitting }) => (
        <Form>
          <div className="mb-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Service Name
            </label>
            <Field
              name="service"
              placeholder="Service"
              className="w-full text-black p-2 border rounded"
            />
            <ErrorMessage
              name="service"
              component="div"
              className="text-red-500 text-xs"
            />
          </div>
          <div className="mb-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price ($)
            </label>
            <Field
              type="number"
              name="prices"
              placeholder="Price"
              className="w-full text-black p-2 border rounded"
            />
            <ErrorMessage
              name="prices"
              component="div"
              className="text-red-500 text-xs"
            />
          </div>
          <div className="mb-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <Field
              name="description"
              as="textarea"
              placeholder="Description"
              className="w-full p-2 h-24 text-black border rounded"
            />
            <ErrorMessage
              name="description"
              component="div"
              className="text-red-500 text-xs"
            />
          </div>

          <div className="my-2">
            <label
              htmlFor="upload"
              className="block p-6 bg-gray-100 border-dashed border-2 border-gray-400 rounded-lg text-center cursor-pointer mb-4"
            >
              <input
                id="upload"
                type="file"
                // multiple
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />

              {previews.length > 0 ? (
                <div className="grid grid-cols-2 gap-2">
                  {previews.map((src, index) => (
                    <div key={index} className="relative">
                      <img
                        src={src}
                        alt={`Preview ${index + 1}`}
                        className="max-h-32 rounded-lg"
                      />
                      <button
                        type="button"
                        className="absolute top-0 right-0 bg-red-500 text-white p-0.5 px-1 rounded text-xs"
                        onClick={() => handleRemove(index)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-10 h-10 text-gray-700 mx-auto mb-2"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
                    />
                  </svg>
                  <p className="text-gray-700 text-sm">
                    Click to upload service thumbnail
                  </p>
                  <p className="text-gray-400 text-xs">
                    Max size: 1MB | Formats: JPG, PNG, GIF
                  </p>
                </>
              )}
            </label>
          </div>

          <div className="text-center mt-4">
            <button
              type="submit"
              disabled={loading || isSubmitting}
              className="bg-black text-white px-6 py-2 rounded"
            >
              {loading ? <Spinner /> : "Submit"}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};
