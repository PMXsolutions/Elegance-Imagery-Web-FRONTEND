import { useState } from "react";
import axios from "axios";

const useImageUploader = ({
  multiple = false,
  maxSizeMB = 2,
  allowedTypes = ["image/jpeg", "image/png", "image/gif"],
}) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (event) => {
    const files = event.target.files;
    if (!files) return;

    let fileArray = Array.from(files);

    // Filter files based on size and type
    fileArray = fileArray.filter((file) => {
      if (!allowedTypes.includes(file.type)) {
        alert(`Invalid file type: ${file.name}`);
        return false;
      }
      if (file.size > maxSizeMB * 1024 * 1024) {
        alert(`File too large: ${file.name} (max ${maxSizeMB}MB)`);
        return false;
      }
      return true;
    });

    if (!multiple) {
      fileArray = fileArray.slice(0, 1); // Ensure only one file is kept
    }

    setSelectedFiles(fileArray);

    // Generate image previews
    const previewUrls = fileArray.map((file) => URL.createObjectURL(file));
    setPreviews(previewUrls);
  };

  // Function to upload images dynamically based on API URL
  const uploadImages = async (apiUrl) => {
    if (selectedFiles.length === 0) {
      alert("Please select at least one image.");
      return;
    }

    setUploading(true);
    const formData = new FormData();

    // Append each file with the correct key name
    selectedFiles.forEach((file, index) => {
      formData.append(`ImageFile${index + 1}`, file);
    });

    try {
      const response = await axios.post(apiUrl, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Upload successful:", response.data);
      alert("Images uploaded successfully!");
      return response.data;
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Failed to upload images. Please try again.");
      throw error;
    } finally {
      setUploading(false);
    }
  };

  return { selectedFiles, previews, handleFileChange, uploadImages, uploading };
};

export default useImageUploader;
