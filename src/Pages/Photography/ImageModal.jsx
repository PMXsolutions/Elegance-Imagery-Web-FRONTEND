import { m } from "framer-motion";
import { fadeIn } from "../../Functions/GlobalAnimations";
export default function ImageModal({
  image,
  video,
  onClose,
  isOpen,
  isImage,
  isVideo,
  title,
}) {
  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 z-[999] flex h-full items-center justify-center bg-black/80 backdrop-blur-sm">
          <m.section
            className="relative w-full max-w-5xl mx-5 overflow-hidden rounded-lg sm:p-4 p-8 bg-black/20 flex justify-center items-center"
            {...fadeIn}
          >
            <button
              className="absolute right-4 top-4 z-10 rounded-full bg-gradient-to-r from-[#556fff] via-[#e05fc4] to-[#ff798e] p-3 text-gray-50 transition-colors hover:bg-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-950"
              aria-label="Close modal"
              title="Close"
              onClick={onClose}
            >
              <XIcon className="h-5 w-5 text-white" />
            </button>
            {/* <img
              src={image}
              alt="Modal Image"
              width={1200}
              height={800}
              className="mx-auto h-full max-h-[80vh] w-full rounded-lg  object-contain"
              style={{ aspectRatio: "1200/800", objectFit: "cover" }}
              loading="lazy"
            /> */}
            <span className="text-white text-lg absolute left-0 top-0 ">
              {title}
            </span>
            {isImage ? (
              <img
                src={image}
                width={1200}
                height={800}
                draggable={false}
                alt="Gallery item"
                className="mx-auto h-full max-h-[80vh] w-auto rounded-lg  object-contain"
                // style={{ aspectRatio: "1200/800", objectFit: "cover" }}
              />
            ) : isVideo ? (
              <video
                src={video}
                controls
                autoPlay
                className="max-h-[80vh] w-full rounded-md"
              />
            ) : (
              <p className="text-white">No preview available</p>
            )}
          </m.section>
        </div>
      )}
    </>
  );
}

function XIcon(props) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
