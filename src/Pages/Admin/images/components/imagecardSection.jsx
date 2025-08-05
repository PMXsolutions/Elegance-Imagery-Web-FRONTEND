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
import { LazyLoadImage } from "react-lazy-load-image-component";
import Dummy from "../../../../Assets/img/dummy-image.jpg";
window.global = window;

const ImageCardsSection = () => {
  const {
    fetchFrontImages,
    loadingFrontImages,
    errorFrontImages,
    frontImages,
  } = useDataStore();

  useEffect(() => {
    fetchFrontImages();
  }, []);

  const imageClassicData = [
    {
      id: 1,
      title: "About Us image",
      img: frontImages?.image1,
      description: "",
      imageKey: "ImageFile1",
    },
    {
      id: 2,
      title: "Service image",
      img: frontImages?.image2,
      description: "",
      imageKey: "ImageFile2",
    },
    // {
    //   id: 3,
    //   title: "Image Three",
    //   img: frontImages?.image3,
    //   description: "",
    //   imageKey: "ImageFile3",
    // },
  ];

  return (
    <>
      {loadingFrontImages && <Spinner color="#071952" />}

      {/* Portfolio Start */}
      <m.section className="bg-[#f7f8fc] py-10" {...fadeIn}>
        <Container>
          <Row className="justify-center">
            <Col xl={5} lg={6} md={8} className="font-serif text-center mb-4">
              <span className="text-[34px] font-serif font-medium uppercase inline-block text-gradient bg-gradient-to-r from-[#556fff] via-[#e05fc4] to-[#ff798e] mb-[15px]">
                Home Images
              </span>
              <h5 className="text-darkgray font-semibold font-serif -tracking-[1px] mb-0">
                {/* Hand crafted pixel perfect designs for your projects */}
              </h5>
            </Col>
          </Row>
        </Container>
        <Container
          fluid
          className="px-[6rem] md:px-[2rem] sm:px-[8px] xs:px-0 "
        >
          <ImageClassic
            className="m-0"
            overlay={["#0039e3", "#4132e0", "#5e28dd", "#741bd9", "#8600d4"]}
            // grid="grid grid-4col xl-grid-4col lg-grid-3col md-grid-2col sm-grid-2col xs-grid-1col xs:mb-[30px]"
            data={imageClassicData.slice(0, 4)}
          />
        </Container>
      </m.section>
    </>
  );
};

export default ImageCardsSection;

export const ImageClassic = ({ data, overlay, grid, className }) => {
  const { fetchFrontImages, frontImages } = useDataStore();
  const [imageSrc, setImageSrc] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [loadingMap, setLoadingMap] = useState({});

  const handleImageChange = async (event, imageKey) => {
    const file = event.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    setImageSrc(URL.createObjectURL(file));

    await uploadImage(file, imageKey); // Pass key like "imageFile1"
  };
  //   console.log(selectedFile);

  const uploadImage = async (file, imageKey) => {
    try {
      setLoadingMap((prev) => ({ ...prev, [imageKey]: true }));

      const formData = new FormData();
      formData.append("FrontPageId", frontImages?.frontPageId); // Use the real ID

      // Add static image URLs — required even if not being changed
      formData.append("image1", frontImages?.image1 || "");
      formData.append("image2", frontImages?.image2 || "");
      formData.append("image3", frontImages?.image3 || "");

      // Nullify all imageFile fields by default
      formData.append("imageFile1", "");
      formData.append("imageFile2", "");
      formData.append("imageFile3", "");

      // Replace just the one that was updated
      formData.set(imageKey, file); // imageKey is "imageFile1", "imageFile2", or "imageFile3"

      const { data } = await axiosInstance.post(
        `/FrontPages/edit/${frontImages?.frontPageId}`,
        formData
      );

      if (data.status === "Success") {
        toast.success("Image updated successfully!");
        fetchFrontImages(); // Refresh data
        setLoadingMap((prev) => ({ ...prev, [imageKey]: false }));
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload image.");
    } finally {
      setLoadingMap((prev) => ({ ...prev, [imageKey]: false }));
    }
  };

  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);

  const handleClick = (i) => {
    console.log(i);

    setIsOpen(true);
    setPhotoIndex(i);
  };

  const style = {
    "--overlay-color": Array.isArray(overlay)
      ? `linear-gradient(to right top, ${overlay.join(",")})`
      : overlay,
  };

  return (
    <div

    // className={`grid-wrapper`}
    >
      <ul
        className="grid grid-cols-2 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2"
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
                {/* <img
                  src={item.img}
                  alt="portfolio"
                  className="w-full"
                  width={540}
                  height={440}
                /> */}

                <div className="h-[40vh]">
                  <LazyLoadImage
                    src={item?.img}
                    alt={`Home ${i}`}
                    useIntersectionObserver={true}
                    placeholderSrc={Dummy}
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = Dummy;
                    }}
                    // className="w-full h-full object-cover transition-transform duration-300"
                    wrapperClassName="w-full h-full block object-cover "
                  />
                  {/* <img
                    src={item?.img}
                    alt={`Portfolio ${i}`}
                    className="w-full h-full object-cover  transition-transform duration-300
                 transform group-hover:scale-105"
                    style={{ objectPosition: "50% 5%" }}
                  /> */}
                </div>
                <div className="portfolio-icon">
                  <div onClick={() => handleClick(i)}>
                    <i className="fas fa-search"></i>
                  </div>
                </div>
              </div>
              {item.title && (
                <div className="portfolio-caption !py-2">
                  {item.title && <span>{item.title}</span>}
                  {/* {item.subtitle && (
                    <span className="text-md block">{item.subtitle}</span>
                  )} */}
                </div>
              )}

              <div className="flex justify-center p-3 bg-gray-100">
                <label className="cursor-pointer bg-black text-white px-4 py-2 rounded-md text-sm shadow-md hover:bg-black/80 transition">
                  {loadingMap[item.imageKey] ? "Uploading..." : "Change Image"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImageChange(e, item.imageKey)}
                  />
                </label>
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
            {data[photoIndex].img ? (
              <img
                src={data[photoIndex].img}
                alt="Front image"
                className="max-h-[80vh] w-auto rounded-md"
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
