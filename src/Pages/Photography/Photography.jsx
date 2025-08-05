import React, { useState } from "react";

// Libraries
import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Parallax } from "react-scroll-parallax";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Keyboard, Pagination } from "swiper/modules";
import { m } from "framer-motion";
import bg1 from "../../Assets/img/bg/elegance-bg1.jpg";
import bg2 from "../../Assets/img/bg/elegance-bg2.jpg";
import bg3 from "../../Assets/img/bg/elegance-bg3.jpg";
import bg4 from "../../Assets/img/bg/elegance-bg-black.jpg";
import bg5 from "../../Assets/img/bg/home-photography-bg-img-03.jpg";
import bg6 from "../../Assets/img/bg/elegance-bg4.jpg";
import bg7 from "../../Assets/img/bg/elegance-photography.jpg";
import bg8 from "../../Assets/img/bg/elegance-videography.webp";
import bg9 from "../../Assets/img/bg/elegance-photobooth.jpg";
import bg10 from "../../Assets/img/bg/elegance-traditional.jpg";
import bg11 from "../../Assets/img/bg/elegance-portrait.jpg";
import bg12 from "../../Assets/img/bg/elegance-mc.jpg";
import bg13 from "../../Assets/img/bg/elegance-one-dance.jpg";
import bg14 from "../../Assets/img/bg/elegance-bouquet.jpg";
import bg15 from "../../Assets/img/bg/elegance-couple.jpg";
import bg16 from "../../Assets/img/bg/elegance-man.png";
// Components
import MouseMove from "../../Components/MouseMove";
import { fadeIn, fadeInLeft, zoomIn } from "../../Functions/GlobalAnimations";
import Buttons from "../../Components/Button/Buttons";
import Overlap from "../../Components/Overlap/Overlap";
import InteractiveBanners06 from "../../Components/InteractiveBanners/InteractiveBanners06";
import PortfolioJustifiedGallery from "../../Components/Portfolio/PortfolioJustifiedGallery";
import TestimonialsCarousel09 from "../../Components/TestimonialCarousel/TestimonialsCarousel09";
import SocialIcons from "../../Components/SocialIcon/SocialIcons";
import { Footer } from "../../Components/Footers/Footer";
import SideButtons from "../../Components/SideButtons";

// Functions
import { addZeroBeforeNumber } from "../../Functions/Utilities";

// Data
import { blogData } from "../../Components/Blogs/BlogData";
import SidebarComponent from "../../Components/SidebarComponent";

const InteractiveBannersData = [
  {
    title: "Photography",
    img: bg7,
    btnTitle: "Portfolio",
    btnLink: "/home-vertical-portfolio",
    imgLink: "#",
  },
  {
    title: "Videography",
    img: bg8,
    btnTitle: "Portfolio",
    btnLink: "/home-vertical-portfolio",
    imgLink: "#",
  },
  {
    title: "Photo booth Services",
    img: bg9,
    btnTitle: "Portfolio",
    btnLink: "/home-vertical-portfolio",
    imgLink: "#",
  },
];
const SwiperImgData = [
  {
    img: bg1,
    title: "ELEGANCE",
    btnName: "explore portfolio",
    btnLink: "/home-vertical-portfolio",
  },
  {
    img: bg2,
    title: "ELEGANCE",
    btnName: "explore portfolio",
    btnLink: "/home-vertical-portfolio",
  },
  {
    img: bg3,
    title: "ELEGANCE",
    btnName: "explore portfolio",
    btnLink: "/home-vertical-portfolio",
  },
];

const portfolioClassicData = [
  {
    title: "Elegance",
    img: bg10,
    category: [""],
    subtitle: "Traditional Wedding",
    link: "#",
  },
  {
    title: "Portrait",
    img: bg12,
    category: [""],
    subtitle: "Truenorth",
    link: "#",
  },
  {
    title: "Photography",
    img: bg11,
    category: [""],
    subtitle: "Educamp",
    link: "#",
  },
  {
    title: "Photography",
    img: bg13,
    category: [""],
    subtitle: "Cortifiel",
    link: "#",
  },
  {
    title: "Photography",
    img: bg14,
    category: [""],
    subtitle: "Instacuppa",
    link: "#",
  },
  {
    title: "Photography",
    img: bg15,
    category: [""],
    subtitle: "Pendant",
    link: "#",
  },
];

const clientData = [
  {
    img: "https://via.placeholder.com/225x110",
  },
  {
    img: "https://via.placeholder.com/225x110",
  },
  {
    img: "https://via.placeholder.com/225x110",
  },
  {
    img: "https://via.placeholder.com/225x110",
  },
];

const FooterIconData = [
  {
    color: "#828282",
    link: "https://web.facebook.com/people/Elegance-Imagery/61558723973336/?_rdc=1&_rdr",
    icon: "fab fa-facebook-f",
  },
  {
    color: "#828282",
    link: "https://twitter.com/",
    icon: "fab fa-twitter",
  },
  {
    color: "#828282",
    link: "https://www.instagram.com/elegance_imagery/",
    icon: "fab fa-instagram",
  },
];

const TestimonialsCarouselData = [
  {
    firstname: "Jemas",
    lastname: "Dossan",
    title: "Art freedom and creativity",
    content:
      "Lorem ipsum dolor sit amet consectetur adipiscing elit, do eiusmod tempor incididunt ut labore et dolore magna aliqua lorem ipsum dolor sit amet consectetur adipiscing elit.",
    img: bg16,
    thumbimg: bg16,
  },
  {
    firstname: "Jeremy",
    lastname: "Girard",
    title: "Design is not making beauty",
    content:
      "Lorem ipsum dolor sit amet consectetur adipiscing elit, do eiusmod tempor incididunt ut labore et dolore magna aliqua lorem ipsum dolor sit amet consectetur adipiscing elit.",
    img: bg16,
    thumbimg: bg16,
  },
  {
    firstname: "Colin",
    lastname: "Powell",
    title: "Design is a plan for elements",
    content:
      "Lorem ipsum dolor sit amet consectetur adipiscing elit, do eiusmod tempor incididunt ut labore et dolore magna aliqua lorem ipsum dolor sit amet consectetur adipiscing elit.",
    img: bg16,
    thumbimg: bg16,
  },
];

// Filter the blog data category wise
const blogMetroData = blogData
  .filter((item) => item.blogType === "metro")
  .filter((item) => item.category.includes("photography"));

const PhotographyPage = (props) => {
  const swiperRef = React.useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);
  return (
    <div style={props.style}>
      <SideButtons />
      {/* Header Start */}
      <SidebarComponent />
      {/* Header End */}

      {/* Section Start */}
      <div className="pl-[65px] md:pl-0">
        {/* Section Start */}
        <section className="relative">
          <Swiper
            modules={[Autoplay, EffectFade, Keyboard, Pagination]}
            effect="fade"
            className="relative swiper-pagination-fractional photography-slider"
            loop={true}
            ref={swiperRef}
            pagination={true}
            keyboard={{ enabled: true, onlyInViewport: true }}
            fadeEffect={{ crossFade: true }}
            slidesPerView={1}
            onSlideChange={(swiperCore) => {
              const { realIndex } = swiperCore;
              setActiveSlide(realIndex);
            }}
          >
            <div
              onClick={() => swiperRef.current.swiper.slidePrev()}
              className="swiper-button-prev"
            >
              <span className="line"></span>
              <span>
                {addZeroBeforeNumber(
                  activeSlide === 0 ? SwiperImgData.length : activeSlide
                )}
              </span>
            </div>
            {SwiperImgData.map((item, i) => {
              return (
                <SwiperSlide
                  key={i}
                  className="relative full-screen flex flex-col items-center justify-center font-serif bg-cover bg-center bg-black/45 bg-blend-multiply xs:h-[664px]"
                  style={{ backgroundImage: `url(${item.img})` }}
                >
                  <Swiper
                    modules={[Autoplay]}
                    autoplay={{ delay: 0, disableOnInteraction: false }}
                    speed={15000}
                    loop={true}
                    allowTouchMove={false}
                    className="absolute top-1/2 w-full -translate-y-1/2 text-[235px] leading-[235px] tracking-[-12px] font-bold uppercase opacity-10 z-0 swiper-auto-slide lg:text-[150px] sm:text-[100px] xs:leading-[60px] xs:text-[80px]"
                  >
                    <SwiperSlide>{item.title}</SwiperSlide>
                    <SwiperSlide>{item.title}</SwiperSlide>
                    <SwiperSlide>{item.title}</SwiperSlide>
                    <SwiperSlide>{item.title}</SwiperSlide>
                  </Swiper>
                  <Row className="h-full">
                    <Col className="h-full justify-center items-center flex flex-col">
                      <m.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={
                          activeSlide === i
                            ? { opacity: 1, y: 0 }
                            : { opacity: 0, y: 0 }
                        }
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="relative overflow-hidden font-serif text-center text-[235px] xl:text-[210px] lg:text-[150px] lg:leading-[150px] md:text-[120px] sm:text-[110px] xs:text-[65px] xs:leading-[76px] leading-none font-bold uppercase landscape:md:text-[57px] landscape:md:leading-[57px]"
                      >
                        <div className="relative z-[5] flex justify-center lg:inline-block text-gradient bg-gradient-to-r from-[#0cd6a2] via-[#56de9c] to-[#c7da26]">
                          {item.title}
                        </div>
                        <MouseMove
                          enableOnHover={true}
                          speed={2}
                          className="absolute top-0 text-gradient bg-transparent"
                        >
                          <span className="inline-block text-border text-border-width-2px text-[#728a70]">
                            {item.title}
                          </span>
                        </MouseMove>
                      </m.div>
                      <m.span
                        className="inline-block uppercase tracking-[10px] text-md lg:text-lg md:text-md sm:text-sm xs:text-xs xs:tracking-[5px]
                        text-center p-2
                        leading-[26px] text-white mt-[25px] landscape:md:text-[7px] landscape:md:leading-[8px] landscape:md:tracking-[7px] landscape:md:mt-0"
                        initial={{ opacity: 0 }}
                        animate={
                          activeSlide === i ? { opacity: 1 } : { opacity: 0 }
                        }
                        transition={{ delay: 1.4, duration: 0.8 }}
                      >
                        Capturing Life's Precious Moments with Elegance
                      </m.span>
                      <m.div
                        className="absolute bottom-[80px] inline-block"
                        initial={{
                          clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
                        }}
                        animate={{
                          clipPath:
                            activeSlide === i
                              ? "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)"
                              : "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
                        }}
                        transition={{ delay: 2, duration: 0.6 }}
                      >
                        <Link
                          aria-label="link for"
                          to={item.btnLink}
                          className="text-[#828282] hover:text-white text-lg inline-block text-decoration-line-bottom-medium font-serif font-normal xs:text-xmd"
                        >
                          {item.btnName}
                        </Link>
                      </m.div>
                    </Col>
                  </Row>
                </SwiperSlide>
              );
            })}
            <div
              onClick={() => swiperRef.current.swiper.slideNext()}
              className="swiper-button-next"
            >
              <span>
                {addZeroBeforeNumber(
                  activeSlide === SwiperImgData.length - 1
                    ? "1"
                    : activeSlide + 2
                )}
              </span>
              <span className="line"></span>
            </div>
          </Swiper>
        </section>
        {/* Section End */}
        <div className="fixed bottom-4 right-4 z-50">
          <Link
            to="/home-booking"
            className="bg-black text-white px-4 py-3 rounded-lg shadow-lg"
          >
            Book Now
          </Link>
        </div>

        <section
          className="py-[160px] cover-background overflow-hidden lg:py-[120px] md:py-[95px] sm:py-[80px] xs:py-[50px]"
          style={{
            backgroundImage: `url(${bg4})`,
          }}
        >
          <Container fluid>
            <m.div className="row justify-end items-end mb-[200px] sm:mb-0">
              <Col xl={3} lg={5} md={6} className="sm:mb-[30px]">
                <h2 className="font-serif font-semibold text-basecolor mb-12 md:w-[95%]">
                  About
                </h2>
                <span className="text-lg leading-[36px] inline-block w-[75%] lg:w-[90%] opacity-60 md:text-xmd xs:leading-[22px]">
                  Our brand is all about elegance and sophistication. Our
                  imagery reflects this through the use of sleek and modern
                  design equipment high-quality photography and Photo Booth
                  Services.
                </span>
              </Col>
              <m.div className="col-lg-3 col-md-6" {...fadeInLeft}>
                <span className="w-[90px] h-[1px] bg-basecolor inline-block align-middle mr-[18px]"></span>
                <a
                  aria-label="gmail"
                  href="mailto:eleganceimagery@outlook.com.au"
                  className="font-serif text-white"
                >
                  eleganceimagery@outlook.com.au
                </a>
              </m.div>
            </m.div>
          </Container>
        </section>
        {/* Section End */}

        {/* Section Start */}
        <section className="overflow-visible pb-[9%] px-[10rem] bg-[#060606] xl:px-0">
          <Container>
            <Row className="justify-center">
              <Overlap>
                <Col className="relative text-center">
                  <m.img
                    width={385}
                    height={705}
                    src={`${bg6}`}
                    className="mx-auto mt-[5.5rem] xs:mt-32"
                    alt="photography"
                    {...{ ...zoomIn, transition: { duration: 0.7 } }}
                  />
                </Col>
              </Overlap>
            </Row>
            <Row className="justify-center">
              <Col lg={3} className="text-center relative -top-[50px] mb-20">
                <span className="w-[1px] h-[60px] bg-mediumgray opacity-20 inline-block mb-[30px]"></span>
                <m.span
                  className="font-serif text-lg uppercase tracking-[3px] block font-medium"
                  {...fadeIn}
                >
                  Services Provided
                </m.span>
              </Col>
            </Row>
          </Container>
          <Container fluid>
            <Row className="justify-center">
              <Col xs={12} lg={11} sm={8}>
                <InteractiveBanners06
                  grid="row-cols-lg-3 gap-y-10 justify-center"
                  data={InteractiveBannersData}
                  animation={fadeIn}
                />
              </Col>
            </Row>
          </Container>
        </section>
        {/* Section End */}

        {/* Section Start */}
        <section className="py-[160px] bg-[#131313] overflow-hidden lg:py-[120px] md:py-[95px] sm:py-[80px] xs:py-[50px]">
          <Container>
            <Row>
              <m.div
                className="md:mb-[50px] xs:mb-[35px] col-xl-5 col-lg-6 col-md-7"
                {...fadeIn}
              >
                <h2 className="heading-3 font-serif font-semibold text-white mb-[30px] xs:mb-8">
                  I am always ready for a challenge.
                </h2>
                <Buttons
                  ariaLabel="link for"
                  to="/home-vertical-portfolio"
                  className="font-medium border-0 flex items-center font-serif uppercase md:mb-[15px] hover:text-white p-0 xs:mb-0"
                  size="xl"
                  color="#c7da26"
                  title="Explore portfolio"
                  icon="line-icon-Arrow-OutRight ml-[15px] text-[40px]"
                  iconPosition="after"
                />
              </m.div>
              <m.div
                className="xs:mb-[35px] col-lg-3 col-sm-6 offset-xl-1"
                {...{
                  ...fadeInLeft,
                  transition: { delay: 0.4, duration: 1, ease: "circOut" },
                }}
              >
                <span className="text-lg inline-block mb-[15px] font-serif text-white xs:text-xmd xs:leading-[22px]">
                  15+ Award winner
                </span>
                <p className="text-lg leading-[36px] inline-block w-[90%] opacity-60 xs:text-xmd xs:leading-[22px]">
                  Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
                  eiusmod.
                </p>
              </m.div>
              <m.div
                className="col-lg-3 col-sm-6"
                {...{
                  ...fadeInLeft,
                  transition: { delay: 0.6, duration: 1, ease: "circOut" },
                }}
              >
                <span className="text-lg inline-block mb-[15px] font-serif text-white xs:text-xmd xs:leading-[22px]">
                  13+ Years experience
                </span>
                <p className="text-lg leading-[36px] inline-block w-[90%] opacity-60 xs:text-xmd xs:leading-[22px]">
                  Lorem ipsum dolor sit amet consectetur adipiscing elit sed do
                  eiusmod.
                </p>
              </m.div>
            </Row>
          </Container>
          <Container fluid className="px-[9.5rem] xl:px-0">
            <Row className="justify-center">
              <Col xl={11} className="mt-[10.5rem] xs:mt-12">
                <PortfolioJustifiedGallery
                  filter={false}
                  grid="grid grid-3col xl-grid-4col lg-grid-3col md-grid-2col sm-grid-2col xs-grid-1col gutter-extra-large"
                  data={portfolioClassicData}
                />
              </Col>
            </Row>
          </Container>
        </section>
        {/* Section End */}

        {/* Section start */}
        <m.div
          className="relative overflow-hidden pb-[130px] lg:pb-[90px] md:pb-[100px] sm:pb-[50px] sm:px-[15px]"
          {...fadeIn}
        >
          <Parallax
            className="lg-no-parallax bg-cover cover-background absolute top-[-30px] left-0 h-[100vh] w-full"
            translateY={[-40, 40]}
            style={{
              backgroundImage: `url(${bg5})`,
            }}
          ></Parallax>
          <m.div {...fadeIn}>
            <Container>
              <Row className="justify-center">
                <Col lg={3} className="text-center mb-20">
                  <span className="w-[1px] h-[65px] bg-mediumgray opacity-20 inline-block mb-[30px]"></span>
                  <span className="font-serif text-lg uppercase tracking-[3px] relative block font-medium xs:text-xmd xs:leading-[22px]">
                    Testimonials
                  </span>
                </Col>
              </Row>
            </Container>
            <Container>
              <Row className="justify-center">
                <Col xs={12} xl={6} lg={7} md={9} className="relative">
                  <TestimonialsCarousel09
                    data={TestimonialsCarouselData}
                    carouselOption={{
                      className: "white-move",
                      slidesPerView: 1,
                      loop: true,
                      navigation: true,
                    }}
                  />
                </Col>
              </Row>
            </Container>
          </m.div>
        </m.div>
        {/* Section end */}

        {/* Section Start */}
        {/* <section className="pb-[130px] bg-[#131313] overflow-visible lg:pb-[90px] md:pb-[75px] sm:py-[50px]">
          <Container>
            <Row>
              <Overlap className="mb-[90px] sm:mb-[50px] xs:mb-12">
                <Col className="text-center relative">
                  <span className="font-serif font-semibold inline-block text-[11rem] leading-[11rem] text-gradient photography-bg-gradient -tracking-[7px] lg:-tracking-[1.5px] sm:text-[8rem] xs:text-[5rem]">
                    memories
                  </span>
                </Col>
              </Overlap>
            </Row>
            <Clients
              grid="row-cols-1 row-cols-md-2 row-cols-lg-4 justify-center"
              theme="client-logo-style-02"
              data={clientData}
              animation={fadeIn}
            />
          </Container>
        </section> */}
        {/* Section End */}

        {/* Section Start */}
        {/* <section className="py-[160px] border-t border-[#ffffff1a] bg-[#131313] overflow-hidden lg:py-[120px] md:py-[95px] sm:py-[80px] xs:py-[50px]">
          <Container>
            <Row className="items-center">
              <Col
                lg={6}
                sm={8}
                className="text-left xs:mb-[15px] xs:text-center"
              >
                <h2 className="heading-4 font-serif font-semibold text-white mb-0">
                  Latest blog posts
                </h2>
              </Col>
              <Col lg={6} sm={4} className="text-right xs:text-center">
                <Buttons
                  ariaLabel="link for"
                  to="/blogs/blog-metro"
                  className="font-medium font-serif uppercase btn-link after:h-[2px] md:text-md md:mb-[15px] after:bg-[#c7da26] hover:text-basecolor hover:bg-basecolor"
                  size="xl"
                  color="#c7da26"
                  title="View all post"
                />
              </Col>
            </Row>
          </Container>
          <Container className="p-0">
            <BlogMetro
              pagination={false}
              grid="mt-[7.5rem] grid grid-3col xl-grid-3col lg-grid-3col md-grid-2col sm-grid-2col xs-grid-1col gutter-large xs:mt-[5.5rem]"
              data={blogMetroData}
            />
          </Container>
        </section> */}
        {/* Section End */}

        {/* Footer Start */}
        <Footer className="bg-[#131313]">
          <div className="py-[50px] border-t border-[#ffffff1a]">
            <Container>
              <Row>
                <Col md={3} className="sm:mb-[20px]">
                  <Link
                    aria-label="link for"
                    to="/"
                    className="sm:flex sm:justify-center"
                  >
                    {/* <img
                      className="max-h-[36px] align-middle"
                      alt="logo"
                      src=""
                      width="111"
                      height="36"
                    /> */}
                  </Link>
                </Col>
                <Col
                  md={6}
                  className="flex justify-center items-center text-center sm:mb-[20px]"
                >
                  <p className="mb-0">
                    © {new Date().getFullYear()} Powered by{" "}
                    <a
                      aria-label="footer link"
                      rel="noreferrer"
                      className="text-white font-medium underline underline-offset-4"
                      href="https://promaxsolutions.com.au/"
                      target="_blank"
                    >
                      PromaxIT Solutions
                    </a>
                  </p>
                </Col>
                <Col md={3} className="text-right footer-icon sm:text-center">
                  <SocialIcons
                    theme="social-icon-style-01"
                    className="justify-end sm:justify-center"
                    size="xs"
                    iconColor="light"
                    data={FooterIconData}
                  />
                </Col>
              </Row>
            </Container>
          </div>
        </Footer>
        {/* Footer End */}
      </div>
    </div>
  );
};

export default PhotographyPage;
