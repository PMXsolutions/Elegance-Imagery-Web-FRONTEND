import { useState } from "react";
import GalleryCardSelection from "./components/gallerycardSection";
import GalleryUploadForm from "./components/GalleryUploadForm";
import { Container } from "react-bootstrap";

const Gallery = () => {
  const [addModal, setAddModal] = useState(false);
  return (
    <div>
      <Container fluid className="px-[6rem] md:px-[2rem] sm:px-[8px] xs:px-0 ">
        <div className="w-full flex justify-end items-center">
          <button
            onClick={() => setAddModal(true)}
            className="py-2 px-8 rounded-md text-sm font-semibold text-white bg-black"
          >
            Add New Photo/Video{" "}
          </button>
        </div>
      </Container>
      <GalleryUploadForm addModal={addModal} setAddModal={setAddModal} />

      <GalleryCardSelection />
    </div>
  );
};

export default Gallery;
