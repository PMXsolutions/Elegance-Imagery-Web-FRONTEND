import React, { useEffect, useState } from "react";

// Libraries
import { Col, Container, Row } from "react-bootstrap";
import { m } from "framer-motion";
import { SwiperSlide, Swiper } from "swiper/react";
import { Parallax } from "react-scroll-parallax";
import { Keyboard } from "swiper/modules";
import { Link as ScrollTo } from "react-scroll";
import Dummy from "../../Assets/img/dummy-image.jpg";
// Components
import Buttons from "../../Components/Button/Buttons";
import Services from "../../Components/Services/Services";
import CustomIconWithText from "../../Components/CustomIconWithText/CustomIconWithText";
import { fadeIn } from "../../Functions/GlobalAnimations";
import Overlap from "../../Components/Overlap/Overlap";
import bg2 from "../../Assets/img/bg/800X548.jpg";
import FooterStyle01 from "../../Components/Footers/FooterStyle01";

// Data
import { CustomIconWithTextData2 } from "../../Components/CustomIconWithText/CustomIconWithTextData";
import { serviceData5 } from "../../Components/Services/ServicesData";
import Section from "./Components/Header/Section";
import SecondHeader from "./Components/Header/SecondHeader";
import { Helmet } from "react-helmet";
import useDataStore from "../../store/useDataStore";
import { Modal } from "rsuite";
import bg12 from "../../Assets/img/bg/No-Image-Placeholder.svg.png";
import { LazyLoadImage } from "react-lazy-load-image-component";
const swiperData = [
  {
    img: bg2,
    title: "Stunning Portraits",
    content:
      "Capture the essence of your personality with our professional portrait photography. We focus on creating images that tell your unique story.",
  },
  {
    img: bg2,
    title: "Event Photography",
    content:
      "From weddings to corporate events, we provide comprehensive photography services that document every special moment with artistry and precision.",
  },
  {
    img: bg2,
    title: "Creative Photo Booths",
    content:
      "Add fun and excitement to your events with our open style photo booths and 360 video booths, offering guests a unique experience and unforgettable memories.",
  },
];

const OurServicesComp = (props) => {
  const swiperRef = React.useRef(null);
  const [priceSingle, setPriceSingle] = useState({});
  const [openModal, setOpenModal] = useState(false);
  const { price, loadingPrice, fetchServicePrice } = useDataStore();
  useEffect(() => {
    fetchServicePrice();
  }, [fetchServicePrice]);
  const pricedata = price?.sort(
    (a, b) =>
      new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime()
  );
  return (
    <div>
      <Helmet>
        <title>Photography Services | Elegance Imagery</title>
        <meta
          name="description"
          content="Explore Elegance Imagery’s range of professional photography services. Whether it's for weddings, events, portraits, or corporate shoots, we offer bespoke photography that captures your special moments."
        />
        <meta
          name="keywords"
          content="photography services, wedding photography, event photography, portrait photography, corporate photography, photography packages"
        />
        <meta
          property="og:title"
          content="Photography Services | Elegance Imagery"
        />
        <meta
          property="og:description"
          content="Elegance Imagery offers a variety of photography services tailored to your needs. From wedding to corporate shoots, our expert photographers will capture your special moments in stunning detail."
        />
        <meta
          property="og:image"
          content="https://www.eleganceimagery.com.au/assets/images/service.jpg"
        />
        <meta
          property="og:url"
          content="https://www.eleganceimagery.com.au/our-services"
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Header Start */}
      <SecondHeader props={props} />
      {/* Header End */}
      {/* Section Start */}
      <Section
        title={"Our services"}
        caption={" Capturing moments that last a lifetime"}
      />
      {/* Section End */}

      {/* Section Start */}
      <section className="py-[130px] overflow-hidden lg:py-[90px] sm:py-[75px] xs:py-[50px]">
        <Container>
          <Row className="items-center justify-center">
            <Col lg={5} md={9} className="mb-[10px] md:mb-28">
              <span className="font-serif mb-[20px] text-gradient bg-gradient-to-r from-[#556fff] via-[#e05fc4] to-[#ff798e] inline-block uppercase font-medium tracking-[1px]">
                Photography Studio
              </span>
              <h4 className="font-serif font-semibold text-darkgray w-[95%]">
                We capture moments that matter to you
              </h4>
              <p className="w-[80%] mb-[25px] lg:w-[95%]">
                Our team specializes in delivering stunning photography services
                that showcase your most cherished memories and create lasting
                impressions. From portraits to events, we bring your vision to
                life.
              </p>
              <ScrollTo
                to="services"
                offset={0}
                delay={0}
                spy={true}
                smooth={true}
                duration={800}
              >
                <Buttons
                  className="btn-fill mt-[15px] font-medium font-serif uppercase rounded md:mb-[15px]"
                  icon="feather-arrow-right"
                  iconPosition="after"
                  themeColor="#232323"
                  color="#fff"
                  size="md"
                  title="Our services"
                />
              </ScrollTo>
            </Col>
            <Col
              lg={7}
              md={9}
              xs={12}
              className="px-[55px] md:pr-[50px] md:pl-[5px]"
            >
              <m.figure className="image-back-offset-shadow w-100">
                <m.img
                  className="rounded-[6px] w-auto h-auto"
                  src="/assets/images/service.jpg"
                  alt="our-services"
                  width="572.5"
                  height="436.53"
                  initial={{ opacity: 0, x: "0", y: "0" }}
                  whileInView={{ opacity: 1, x: "10px", y: "-20px" }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, easing: "linear" }}
                />
                <m.span
                  className="rounded-[6px]"
                  {...{ ...fadeIn, animate: { x: "35px", y: "5px" } }}
                ></m.span>
              </m.figure>
            </Col>
          </Row>
        </Container>
      </section>
      {/* Section End */}

      {/* Section Start */}
      <section className="bg-lightgray z-[1] relative py-[130px] lg:py-[90px] sm:py-[75px] xs:py-[50px]">
        <Container>
          <Row className="justify-center">
            <Col
              md={6}
              className="font-serif justify-center flex flex-col items-center mb-20 sm:mb-12"
            >
              <span className="mb-[10px] inline-block uppercase font-medium text-gradient bg-gradient-to-r from-[#556fff] via-[#e05fc4] to-[#ff798e] tracking-[1px]">
                Capturing Your Moments
              </span>
              <h5 className="text-darkgray font-semibold -tracking-[1px]">
                Creative Photography Solutions
              </h5>
            </Col>
          </Row>
          <Row className="justify-center">
            <Col lg={12} md={10} xs={12} className="xs:px-0">
              <Services
                grid="row-cols-lg-3 row-cols-1 md:my-0 md:mx-auto gap-y-[15px]"
                theme="service-style-05"
                className=""
                data={serviceData5}
                animation={fadeIn}
              />
            </Col>
          </Row>
        </Container>
      </section>
      {/* Section End */}

      {/* Section Start */}
      <m.section
        id="services"
        className="relative py-[130px] lg:py-[90px] sm:py-[75px] xs:py-[50px]"
        {...fadeIn}
      >
        <Parallax
          className="lg-no-parallax bg-cover absolute -top-[50px] left-0 w-full h-[100vh]"
          translateY={[-50, 50]}
          style={{
            backgroundImage: `url(/assets/img/webp/our-services-17.webp)`,
          }}
        ></Parallax>
        <Container>
          <Row>
            <Col xl={7} lg={8} md={12} className="md:mb-[40px]">
              <Row>
                <Col className="relative mb-12 lg:mb-[40px] sm:mb-[7.5rem] xs:mb-[4.5rem]">
                  <span className="font-serif mb-[20px] text-gradient bg-gradient-to-r from-[#556fff] via-[#e05fc4] to-[#ff798e] inline-block uppercase font-medium tracking-[1px]">
                    What We Offer
                  </span>
                  <h5 className="font-serif font-semibold text-darkgray">
                    Elevate Your Events with Our Professional Photography
                    Services
                  </h5>
                  <p className="w-[80%] mb-[4.5rem] md:w-full">
                    Our photography services are designed to capture the essence
                    of your special moments. From weddings to corporate events,
                    we provide stunning visuals that tell your unique story. Our
                    team of experienced photographers uses high-quality
                    equipment and creative techniques to ensure every detail is
                    beautifully documented.
                  </p>

                  <div className="flex">
                    <div
                      onClick={() => swiperRef.current.swiper.slidePrev()}
                      className="btn-slider-next transition-default rounded-full flex justify-center items-center text-black bg-transparent border-[1px] border-mediumgray right-inherit left-[65px] h-[40px] w-[40px] cursor-pointer hover:shadow-[0_0_20px_rgba(0,0,0,0.15)] hover:border-white hover:bg-white"
                    >
                      <button className="text-xmd leading-none">
                        <i className="feather-arrow-left"></i>
                      </button>
                    </div>
                    <div
                      onClick={() => swiperRef.current.swiper.slideNext()}
                      className="btn-slider-prev transition-default rounded-full flex justify-center items-center text-black right-inherit border-[1px] border-mediumgray h-[40px] w-[40px] ml-[10px] cursor-pointer hover:shadow-[0_0_20px_rgba(0,0,0,0.15)] hover:border-white hover:bg-white"
                    >
                      <button className="text-xmd leading-none">
                        <i className="feather-arrow-right"></i>
                      </button>
                    </div>
                  </div>
                </Col>
                <Col>
                  <Swiper
                    ref={swiperRef}
                    effect="slide"
                    modules={[Keyboard]}
                    keyboard={{ enabled: true, onlyInViewport: true }}
                    slidesPerView={1}
                    loop={true}
                  >
                    {swiperData.map((item, i) => {
                      return (
                        <SwiperSlide key={i}>
                          <div className="border border-mediumgray rounded-[4px] overflow-hidden mr-[5px] xs:mr-0">
                            <Row className="g-0 row-cols-1 row-cols-sm-2">
                              <Col
                                className="cover-background xs:h-[250px]"
                                style={{ backgroundImage: `url(${item.img})` }}
                              ></Col>
                              <Col>
                                <div className="p-16 lg:p-12">
                                  <span className="font-serif text-darkgray font-medium inline-block mb-[15px] text-xmd">
                                    {item.title}
                                  </span>
                                  <p className="mb-[25px]">{item.content}</p>
                                  {/* <Buttons
                                    href="/page/about-us"
                                    className="btn-fill font-medium font-serif uppercase rounded md:mb-[15px]"
                                    themeColor="#232323"
                                    color="#fff"
                                    size="xs"
                                    title="read more"
                                  /> */}
                                </div>
                              </Col>
                            </Row>
                          </div>
                        </SwiperSlide>
                      );
                    })}
                  </Swiper>
                </Col>
              </Row>
            </Col>
            <Col lg={4} md={12} xl={{ offset: 1 }}>
              <div className="sticky top-0">
                <div className="ourservice-list relative bg-gradient-to-bl from-[#741bd9] to-[#0039e3] w-full overflow-hidden rounded-[4px] p-16 lg:p-12 md:p-16">
                  <i className="line-icon-Camera-2 text-[11rem] leading-[11rem] text-darkgray opacity-20 absolute -top-[20px] -left-[30px]"></i>
                  <h6 className="font-serif font-medium text-white mb-[35px] sm:mb-[15px] relative z-[1]">
                    Service Listings
                  </h6>
                  <ul className="list-style-03 font-serif">
                    {pricedata.length > 0 &&
                      pricedata.map((item, i) => {
                        return (
                          <li
                            onClick={() => {
                              setOpenModal(true);
                              setPriceSingle(item);
                            }}
                            key={item.servicePriceId}
                            className="border-[#ffffff33] cursor-pointer  text-white !py-[10px] px-0 border-b mb-0"
                          >
                            {item.service}
                          </li>
                        );
                      })}
                  </ul>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </m.section>
      {/* Section End */}

      {/* Section Start */}
      <section className="text-center relative grid-rows-3 grid-cols-2 py-[130px] opacity-[1] overflow-hidden bg-lightgray lg:py-[90px] sm:py-[75px] xs:py-[50px]">
        <Container>
          <CustomIconWithText
            grid="row-cols-1 row-cols-lg-3 row-cols-sm-2"
            theme="custom-icon-with-text02"
            data={CustomIconWithTextData2}
            animationDelay={0.3}
            animation={fadeIn}
          />
        </Container>
      </section>
      {/* Section End */}

      <m.section className="bg-[#262b35] sm:bg-lightgray" {...fadeIn}>
        <Container className="sm:pb-[50px]">
          <Row className="xs:mx-0">
            <Overlap className="relative bg-white rounded-[5px] px-[0px] py-[65px] md:p-[40px] xs:px-[20px] flex sm:flex sm:justify-center sm:items-center sm:flex-col">
              <Col
                lg={{ span: 5, offset: 1 }}
                md={7}
                sm={8}
                className="text-start sm:mb-[20px]"
              >
                <h5 className="font-serif font-medium text-darkgray w-[98%] mb-0 lg:w-full sm:text-center">
                  Elegancy Imagery captures the essence of your moments.
                </h5>
              </Col>
            </Overlap>
          </Row>
        </Container>
        {/* footer Start */}
        <FooterStyle01 theme="dark" className="text-slateblue bg-[#262b35]" />
        {/* footer End */}
      </m.section>

      <Modal open={openModal} onClose={() => setOpenModal(false)} autoFocus>
        <Modal.Header>
          <Modal.Title className="font-bold">
            <h4 className="border-b-2 text-[23px] text-black">
              {priceSingle.service}
            </h4>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div
            id="whoobe-3fery"
            className="w-full  justify-center items-center bg-white  rounded-lg flex flex-col"
          >
            <div className="w-full h-[300px] oveflow-hidden ">
              {/* <img
                src={priceSingle.thumbnailUrl || bg12}
                alt={priceSingle.service}
                title={priceSingle.service}
                className="w-full h-full   rounded-t-lg"
                id="whoobe-ixxe5"
              /> */}

              <LazyLoadImage
                src={priceSingle.thumbnailUrl || bg12}
                alt={priceSingle.service}
                useIntersectionObserver={true}
                placeholderSrc={Dummy}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = Dummy;
                }}
                className="w-full h-full  transition-transform duration-300"
                wrapperClassName="w-full h-full block  "
              />
            </div>
            <div
              id="whoobe-1okdg"
              className="w-full py-4 justify-start flex flex-col"
            >
              <p className="border-b-2 text-[18px] text-black">
                Price: <span className="font-bold">${priceSingle.price}</span>
              </p>
              {priceSingle.description && (
                <p className="border-b-2 text-[18px] text-black">
                  Description:{" "}
                  <span className="font-bold">
                    {priceSingle.description || ""}
                  </span>
                </p>
              )}
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer></Modal.Footer>
      </Modal>
    </div>
  );
};

export default OurServicesComp;
