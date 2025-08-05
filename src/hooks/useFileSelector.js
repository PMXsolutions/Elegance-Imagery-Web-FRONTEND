import { useState } from "react";

const useFileSelector = (multiple = false) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previews, setPreviews] = useState([]);

  const handleFileChange = (event) => {
    const files = event.target.files;
    if (!files) return;

    let fileArray = Array.from(files);
    setSelectedFiles(fileArray);

    const previewUrls = fileArray.map((file) => URL.createObjectURL(file));
    setPreviews(previewUrls);
  };

  return { selectedFiles, previews, handleFileChange };
};

export default useFileSelector;
