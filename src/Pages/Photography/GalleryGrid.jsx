import { useEffect, useState } from "react";
import Spinner from "../../Components/Spinner";
import { m } from "framer-motion";
import { Col, Container, Row } from "react-bootstrap";
import { fadeIn } from "../../Functions/GlobalAnimations";
import PaginationComponent from "../../Components/CustomPagination";
import useDataStore from "../../store/useDataStore";
import Dummy from "../../Assets/img/dummy-image.jpg";

import { Modal } from "rsuite";
import { LazyLoadImage } from "react-lazy-load-image-component";
import ImageSkeleton from "./Components/Loader/image";
window.global = window;

const GalleryGrid = () => {
  const { fetchGallery, loadingGallery, galleryImages } = useDataStore();
  const itemsPerPage = 16;
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    fetchGallery();
  }, []);

  const galleryData = galleryImages?.sort(
    (a, b) =>
      new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime()
  );

  // Pagination: calculate start & end index
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  // Get items for the current page
  const currentGalleryData = galleryData?.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  // Update total pages when data changes
  useEffect(() => {
    setCurrentPage(1);
  }, [galleryImages]);

  useEffect(() => {
    if (galleryData?.length) {
      setTotalPages(Math.ceil(galleryData.length / itemsPerPage));
    }
  }, [galleryData]);
  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((prev) => prev + 1);
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) setCurrentPage((prev) => prev - 1);
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <>
      {/* Portfolio Start */}
      <m.section className="bg-[#f7f8fc] py-4" {...fadeIn}>
        <Container>
          <Row className="justify-center">
            <Col xl={5} lg={6} md={8} className="font-serif text-center ">
              <span className="text-[34px] font-serif font-medium uppercase inline-block text-gradient bg-gradient-to-r from-[#556fff] via-[#e05fc4] to-[#ff798e] mb-[15px]">
                Elegance Gallery
              </span>
            </Col>
          </Row>
        </Container>

        <Container
          fluid
          className="px-[6rem] md:px-[2rem] sm:px-[8px] xs:px-0 "
        >
          {loadingGallery ? (
            <div className="grid grid-cols-4 sm:grid-cols-1 lg:grid-cols-3 gap-4 p-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <ImageSkeleton key={i} className="w-full h-[279.61px]" />
              ))}
            </div>
          ) : (
            <ImageClassic
              className="m-0"
              overlay={["#0039e3", "#4132e0", "#5e28dd", "#741bd9", "#8600d4"]}
              data={currentGalleryData}
            />
          )}

          <PaginationComponent
            currentPage={currentPage}
            handleNextPage={handleNextPage}
            handlePageChange={handlePageChange}
            handlePreviousPage={handlePreviousPage}
            setCurrentPage={setCurrentPage}
            totalPages={totalPages}
          />
        </Container>
      </m.section>
    </>
  );
};

export default GalleryGrid;

export const ImageClassic = ({ data, overlay, grid, className }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  const handleClick = (i) => {
    setIsOpen(true);
    setPhotoIndex(i);
  };

  const style = {
    "--overlay-color": Array.isArray(overlay)
      ? `linear-gradient(to right top, ${overlay.join(",")})`
      : overlay,
  };

  return (
    <div className={`grid-wrapper`}>
      <ul
        className="grid grid-cols-4 sm:grid-cols-1 lg:grid-cols-3"
        // className={`grid-container ${grid} ${className || ""}`}
      >
        {data.map((item, i) => (
          <li key={i} className="grid-item p-[15px]">
            <m.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="portfolio-classic"
            >
              <div className="portfolio-image" style={style}>
                <div className="h-[300px] w-full overflow-hidden">
                  {item.isImage ? (
                    <LazyLoadImage
                      src={item?.imageUrl}
                      alt={`Portfolio ${item.galleryId}`}
                      useIntersectionObserver={true}
                      placeholderSrc={Dummy}
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = Dummy;
                      }}
                      className="w-full h-full object-cover transition-transform duration-300"
                      wrapperClassName=" object-fill w-full h-full overflow-hidden "
                    />
                  ) : item.isVideo ? (
                    <video
                      poster="/assets/vid.png"
                      src={item?.content_URL}
                      controls
                      className="w-full h-full object-cover rounded-md"
                      style={{ objectPosition: "center" }}
                    />
                  ) : null}
                </div>

                <div className="portfolio-icon">
                  <div onClick={() => handleClick(i)}>
                    <i className="fas fa-search"></i>
                  </div>
                </div>
              </div>
            </m.div>
          </li>
        ))}
      </ul>

      {isOpen && (
        <Modal
          open={isOpen}
          onClose={() => setIsOpen(false)}
          size="lg"
          // backdrop="static"
          autoFocus
          backdropClassName="bg-black/80"
        >
          <Modal.Header>
            <Modal.Title className="font-bold text-sm">
              {data[photoIndex].title}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body className="flex justify-center items-center ">
            {data[photoIndex].isImage ? (
              <img
                src={data[photoIndex].imageUrl}
                alt="Gallery item"
                className="max-h-[80vh] w-auto rounded-md"
              />
            ) : data[photoIndex].isVideo ? (
              <video
                src={data[photoIndex].content_URL}
                controls
                autoPlay
                className="max-h-[80vh] w-full rounded-md"
              />
            ) : (
              <p>No preview available</p>
            )}
          </Modal.Body>
        </Modal>
      )}
    </div>
  );
};
