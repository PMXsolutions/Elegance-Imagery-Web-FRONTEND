import React from "react";

const ServiceCard = ({
  service,
  price,
  thumbnail,
  onAddReport,
  onDelReport,
}) => {
  return (
    <div className="flex items-center bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
      {/* Thumbnail / Placeholder */}
      <div className="w-24 h-24 flex-shrink-0 bg-gray-100 flex items-center justify-center">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={service}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-gray-400 text-sm font-medium">No Image</span>
        )}
      </div>

      {/* Service Info */}
      <div className="flex-1 px-4 py-3">
        <h3 className="text-base font-semibold text-gray-700">{service}</h3>
        <p className="text-sm text-gray-500 mt-1">
          Price: <span className="font-semibold text-black">${price}</span>
        </p>

        {/* Actions */}
        <div className="mt-3 flex gap-2">
          <button
            onClick={onAddReport}
            className="bg-black text-white text-sm px-4 py-1.5 rounded-md hover:bg-gray-900 transition"
          >
            Edit
          </button>
          <button
            onClick={onDelReport}
            className="bg-red-500 text-white text-sm px-4 py-1.5 rounded-md hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
