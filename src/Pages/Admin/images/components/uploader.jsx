import { useState } from "react";

const ImageUploader = ({ onUpload, uploadLabel = "Upload Images" }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previews, setPreviews] = useState([]);

  const handleFileChange = (event) => {
    const files = event.target.files;
    if (!files) return;

    const fileArray = Array.from(files);
    setSelectedFiles(fileArray);

    const previewUrls = fileArray.map((file) => URL.createObjectURL(file));
    setPreviews(previewUrls);
  };

  const handleDelete = (index) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);

    setSelectedFiles(newFiles);
    setPreviews(newPreviews);
  };

  return (
    <section className="container  items-center">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-4 py-6">
          <label
            htmlFor="upload"
            className="block max-w-sm p-6 bg-gray-100 border-dashed border-2 border-gray-400 rounded-lg text-center cursor-pointer"
          >
            <input
              id="upload"
              type="file"
              multiple
              className="hidden"
              accept="image/*"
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
                <p className="text-gray-700 text-sm">Click to upload images</p>
                <p className="text-gray-400 text-xs">
                  Max size: 2MB | Formats: JPG, PNG, GIF
                </p>
              </>
            )}
          </label>

          {/* File name list */}
          {selectedFiles.length > 0 && (
            <div className="mt-3">
              {selectedFiles.map((file, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center bg-gray-200 p-2 rounded-lg text-sm my-1"
                >
                  <p className="text-gray-500">{file.name}</p>
                  <button
                    className="text-red-500 text-xs"
                    onClick={() => handleDelete(index)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Upload Button */}
          <button
            className="w-full mt-4 text-white bg-[#050708] hover:bg-[#050708]/90 focus:ring-4 focus:outline-none font-medium rounded-lg text-sm px-5 py-2.5"
            onClick={() => onUpload(selectedFiles)}
          >
            <span className="text-center ml-2">{uploadLabel}</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ImageUploader;
