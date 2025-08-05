import { toast } from "react-toastify";
import axiosInstance from "../../../../store/axiosInstance";

const uploadToFrontPages = async (files) => {
  if (files.length === 0) return alert("No files selected!");

  const formData = new FormData();
  // formData.append("FrontPagesId", 1);

  files.forEach((file, index) => {
    formData.append(`ImageFile${index + 1}`, file);
  });

  try {
    const response = await axiosInstance.post(
      "/FrontPages/add_images",
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );
    // const response = await axiosInstance.post(
    //   `/FrontPages/edit/${1}`,
    //   formData
    // );

    toast.success("Uploaded successfully!");
    return response.data;
  } catch (error) {
    console.error("Upload failed:", error);
    toast.error("Upload failed!");
  }
};

export default uploadToFrontPages;
