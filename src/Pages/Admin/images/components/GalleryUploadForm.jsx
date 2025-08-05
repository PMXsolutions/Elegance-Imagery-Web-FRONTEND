import React, { useState, useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axiosInstance from "../../../../store/axiosInstance";
import { toast } from "react-toastify";
import useDataStore from "../../../../store/useDataStore";
import { Modal } from "rsuite";
import imageCompression from "browser-image-compression";

const validationSchema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  //   contentType: Yup.string().required("Content Type is required"),
  description: Yup.string().required("Description is required"),
  isVideo: Yup.boolean(),
  videoURL: Yup.string().when("isVideo", {
    is: true,
    then: (schema) =>
      schema.required("Video URL is required").url("Must be a valid URL"),
    otherwise: (schema) => schema.notRequired(),
  }),
});

const GalleryUploadForm = ({ addModal, setAddModal }) => {
  const { fetchGallery } = useDataStore();
  const [previews, setPreviews] = useState([]);
  const [selectedFiles, setSelectedFiles] = useState([]);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(files);
    const previews = files.map((file) => URL.createObjectURL(file));
    setPreviews(previews);
  };

  // useEffect(() => {
  //   return () => {
  //     previews.forEach((preview) => URL.revokeObjectURL(preview));
  //   };
  // }, [previews]);

  // const handleFileChange = async (e) => {
  //   const files = Array.from(e.target.files);
  //   const compressedFiles = [];

  //   for (const file of files) {
  //     try {
  //       const options = {
  //         maxSizeMB: 1, // Adjust this value based on what your backend can handle
  //         maxWidthOrHeight: 1920,
  //         useWebWorker: true,
  //       };

  //       const compressedFile = await imageCompression(file, options);
  //       compressedFiles.push(compressedFile);
  //     } catch (err) {
  //       console.error("Compression failed:", err);
  //       toast.error("Image compression failed");
  //     }
  //   }

  //   setSelectedFiles(compressedFiles);
  //   setPreviews(compressedFiles.map((file) => URL.createObjectURL(file)));
  // };

  const handleDelete = (index) => {
    const updatedFiles = [...selectedFiles];
    const updatedPreviews = [...previews];
    updatedFiles.splice(index, 1);
    updatedPreviews.splice(index, 1);
    setSelectedFiles(updatedFiles);
    setPreviews(updatedPreviews);
  };

  const handleUpload = async (values, { setSubmitting, resetForm }) => {
    const { title, description, isVideo, videoURL } = values;

    if (isVideo) {
      const formData = new FormData();
      formData.append("Title", title);
      formData.append("Content_Type", "video/mp4");
      formData.append("IsVideo", true);
      formData.append("IsImage", false);
      formData.append("Content_URL", videoURL);
      formData.append("Description", description);

      try {
        const response = await axiosInstance.post(
          "/Galleries/add_gallery",
          formData,
          { headers: { "Content-Type": "multipart/form-data" } }
        );

        toast.success("Video uploaded successfully!");
        fetchGallery();
        resetForm();
        setAddModal(false);
        return response.data;
      } catch (error) {
        console.error("Upload failed:", error);
        toast.error("Upload failed!");
      } finally {
        setSubmitting(false);
      }
    } else {
      if (selectedFiles.length === 0) {
        toast.info("Please select at least one image");
        return;
      }

      for (const file of selectedFiles) {
        const formData = new FormData();
        formData.append("Title", title);
        formData.append("Content_Type", "image/JPG");
        formData.append("IsImage", true);
        formData.append("IsVideo", false);
        formData.append("ImageFile", file);
        formData.append("Content_URL", "");
        formData.append("Description", description);

        try {
          const response = await axiosInstance.post(
            "/Galleries/add_gallery",
            formData,
            { headers: { "Content-Type": "multipart/form-data" } }
          );

          toast.success("Uploaded successfully!");
          fetchGallery();
          resetForm();
          setPreviews([]);
          setSelectedFiles([]);
          setSubmitting(false);
          setAddModal(false);
          return response.data;
        } catch (error) {
          console.error("Upload failed:", error);
          toast.error("Upload failed!");
          setSubmitting(false);
        }
      }
    }
  };

  return (
    <>
      <Modal
        open={addModal}
        onClose={() => setAddModal(false)}
        backdrop="static"
        autoFocus
      >
        <Modal.Header>
          <Modal.Title className="font-bold">
            Add Gallery Image/Video
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div>
            <Formik
              initialValues={{
                title: "",
                contentType: "",
                description: "",
                isVideo: false,
                videoURL: "",
              }}
              validationSchema={validationSchema}
              onSubmit={handleUpload}
            >
              {({ values, isSubmitting, setFieldValue }) => (
                <Form>
                  <div className="mb-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Title
                    </label>
                    <Field
                      name="title"
                      placeholder="Title"
                      className="w-full p-2 border text-black rounded"
                    />
                    <ErrorMessage
                      name="title"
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

                  <div className="flex items-center gap-2 mb-2">
                    <label className="text-sm font-medium">Upload Video?</label>
                    <Field
                      type="checkbox"
                      name="isVideo"
                      className="h-4 w-4"
                      onChange={(e) =>
                        setFieldValue("isVideo", e.target.checked)
                      }
                    />
                  </div>

                  {values.isVideo ? (
                    <div className="mb-4">
                      <Field
                        name="videoURL"
                        placeholder="Video URL"
                        className="w-full p-2 border text-black rounded"
                      />
                      <ErrorMessage
                        name="videoURL"
                        component="div"
                        className="text-red-500 text-xs"
                      />
                    </div>
                  ) : (
                    <label
                      htmlFor="upload"
                      className="block p-6 bg-gray-100 border-dashed border-2 border-gray-400 rounded-lg text-center cursor-pointer mb-4"
                    >
                      <input
                        id="upload"
                        type="file"
                        multiple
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
                                onClick={() => handleDelete(index)}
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
                            Click to upload images
                          </p>
                          <p className="text-gray-400 text-xs">
                            Max size: 2MB | Formats: JPG, PNG, GIF
                          </p>
                        </>
                      )}
                    </label>
                  )}

                  <button
                    type="submit"
                    className="w-full text-white bg-black hover:bg-gray-900 font-medium rounded-lg text-sm px-5 py-2.5"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Uploading..." : "Upload"}
                  </button>
                </Form>
              )}
            </Formik>
          </div>
        </Modal.Body>
        <Modal.Footer></Modal.Footer>
      </Modal>
      {/* </div>
    </section> */}
    </>
  );
};

export default GalleryUploadForm;
