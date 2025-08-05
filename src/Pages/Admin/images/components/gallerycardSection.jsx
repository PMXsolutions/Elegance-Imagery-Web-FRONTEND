import { useEffect, useState } from "react";
import useDataStore from "../../../../store/useDataStore";
import Spinner from "../../../../Components/Spinner";
import { toast } from "react-toastify";
import axiosInstance from "../../../../store/axiosInstance";
import { m } from "framer-motion";
import { Col, Container, Row } from "react-bootstrap";
import { fadeIn } from "../../../../Functions/GlobalAnimations";
import PropTypes from "prop-types";
import { Modal } from "rsuite";
import PaginationComponent from "../../../../Components/CustomPagination";
import ImageModal from "../../../Photography/ImageModal";
import { LazyLoadImage } from "react-lazy-load-image-component";
import ImageSkeleton from "../../../Photography/Components/Loader/image";
import Dummy from "../../../../Assets/img/dummy-image.jpg";
window.global = window;

const GalleryCardSelection = () => {
  const { fetchGallery, loadingGallery, errorGallery, galleryImages } =
    useDataStore();
  const itemsPerPage = 12;
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    fetchGallery();
  }, []);

  //   [
  //     {
  //         "galleryId": "43cd1ed0-10fa-40f3-62e7-08dd74716a9e",
  //         "title": "Rukayat",
  //         "content_Type": "image/JPG",
  //         "isVideo": false,
  //         "isImage": true,
  //         "author_UserId": null,
  //         "author": null,
  //         "published_Date": "0001-01-01T00:00:00",
  //         "content_URL": null,
  //         "description": "This is ruka",
  //         "imageUrl": "https://profitmax-001-site11.ctempurl.com/Uploads/about2254102518.jpg",
  //         "imageFile": null,
  //         "dateCreated": "2025-04-05T11:41:02.6002785",
  //         "userCreated": null,
  //         "dateModified": "2025-04-05T11:41:02.6003328",
  //         "userModified": null
  //     }
  // ]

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
      {loadingGallery && <Spinner color="#071952" />}
      <m.section className="bg-[#f7f8fc] py-4" {...fadeIn}>
        <Container>
          <Row className="justify-center">
            <Col xl={5} lg={6} md={8} className="font-serif text-center mb-4">
              <span className="text-[34px] font-serif font-medium uppercase inline-block text-gradient bg-gradient-to-r from-[#556fff] via-[#e05fc4] to-[#ff798e] mb-[15px]">
                Gallery Images
              </span>
              <h5 className="text-darkgray font-semibold font-serif -tracking-[1px] mb-0">
                {/* Hand crafted pixel perfect designs for your projects */}
              </h5>

              <PaginationComponent
                currentPage={currentPage}
                handleNextPage={handleNextPage}
                handlePageChange={handlePageChange}
                handlePreviousPage={handlePreviousPage}
                setCurrentPage={setCurrentPage}
                totalPages={totalPages}
              />
            </Col>
          </Row>
        </Container>
        <Container
          fluid
          className="px-[6rem] md:px-[2rem] sm:px-[8px] xs:px-0 "
        >
          {loadingGallery ? (
            <div className="grid grid-cols-3 sm:grid-cols-1 lg:grid-cols-3 gap-4 p-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <ImageSkeleton key={i} className="w-full h-[300px]" />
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

export default GalleryCardSelection;

export const ImageClassic = ({ data, overlay, grid, className }) => {
  const { fetchGallery } = useDataStore();
  const [loading, setLoading] = useState(false);
  const [galleryId, setGalleryId] = useState("");
  const [delModal, setDelModal] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  // /Galleries/delete/{id}

  const handleDelete = async () => {
    try {
      setLoading(true);
      const { data } = await axiosInstance.post(
        `/Galleries/delete/${galleryId}`
      );
      if (data.status === "Success") {
        toast.success("Image deleted successfully!");
        fetchGallery();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Failed to delete image.");
    } finally {
      setLoading(false);
      setDelModal(false);
    }
  };

  const handleOpen = (i) => {
    setDelModal(true);
    setGalleryId(i);
  };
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
        className="grid grid-cols-3 sm:grid-cols-1"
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
                <div className="h-[300px]">
                  {item.isImage ? (
                    <LazyLoadImage
                      src={item?.imageUrl}
                      alt={`Gallery ${item.galleryId}`}
                      useIntersectionObserver={true}
                      placeholderSrc={Dummy}
                      onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = Dummy;
                      }}
                      className="h-[300px]  transition-transform duration-300"
                      wrapperClassName="w-full h-full block object-cover "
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
                  <div onClick={() => handleOpen(item.galleryId)}>
                    <i className="fas fa-trash"></i>
                  </div>
                </div>
              </div>
            </m.div>
          </li>
        ))}
      </ul>

      {isOpen && (
        <ImageModal
          image={data[photoIndex].imageUrl}
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          isImage={data[photoIndex].isImage}
          isVideo={data[photoIndex].isVideo}
          video={data[photoIndex].content_URL}
          title={data[photoIndex].title}
        />
      )}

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

      <Modal
        open={delModal}
        onClose={() => setDelModal(false)}
        backdrop="static"
        autoFocus
        size={"xs"}
      >
        <Modal.Header>
          <Modal.Title className="font-bold text-sm">Delete Photo</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="">
            <p className="mb-4 font-bold text-lg">
              Are you sure you want to delete this photo?
            </p>
            <div className="flex justify-center items-center space-x-4">
              <button
                disabled={loading}
                onClick={() => setDelModal(false)}
                className="text-white bg-red-500 hover:bg-red-300 focus:ring-4 focus:ring-red-500 
font-medium rounded-md text-md px-8 py-2 me-2 mt-2 dark:bg-red-500 dark:hover:bg-red-500 focus:outline-none
dark:focus:ring-red-500"
              >
                No, Cancel
              </button>

              <button
                disabled={loading}
                onClick={handleDelete}
                className="text-white bg-black hover:bg-gray-400 focus:ring-4 focus:ring-gray-500 
font-medium rounded-md text-md px-8 py-2 me-2 mt-2 dark:bg-gray-500 dark:hover:bg-gray-500 focus:outline-none
dark:focus:ring-gray-300"
              >
                {loading ? "Loading..." : " Confirm"}
              </button>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer></Modal.Footer>
      </Modal>
    </div>
  );
};

ImageClassic.propTypes = {
  grid: PropTypes.string,
  className: PropTypes.string,
  overlay: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.arrayOf(PropTypes.string),
  ]),
  data: PropTypes.arrayOf(
    PropTypes.exact({
      subtitle: PropTypes.string,
      title: PropTypes.string,
      img: PropTypes.string,
      category: PropTypes.array, // can be ignored if not filtering
      link: PropTypes.string, // can be ignored if not used
      double_col: PropTypes.bool,
    })
  ).isRequired,
};
