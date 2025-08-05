import React, { useEffect } from "react";
import { m, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import SideButtons from "../../../Components/SideButtons";
import SecondHeader from "../Components/Header/SecondHeader";
import FooterStyle01 from "../../../Components/Footers/FooterStyle01";
import { Helmet } from "react-helmet";

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0 },
  hover: { scale: 1.05 },
};

const OpenStyleCard = ({ service }) => {
  const controls = useAnimation();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [controls, inView]);

  return (
    <m.div
      className="block rounded-xl border border-gray-100 
      p-4 shadow-sm hover:border-gray-200 hover:ring-1 hover:ring-gray-200 
      focus:outline-none focus:ring text-center"
      ref={ref}
      variants={cardVariants}
      initial="hidden"
      animate={controls}
      whileHover="hover"
      transition={{ duration: 0.9, ease: "easeInOut" }}
    >
      <span className="inline-block rounded-lg bg-gray-50 p-3">
        {service.icon}
      </span>

      <h2 className="mt-2 font-bold text-black text-lg">{service.title}</h2>

      <p className="sm:mt-1 block sm:text-sm sm:text-gray-600">
        {service.description}
      </p>
    </m.div>
  );
};

const OpenStyle = (props) => {
  const photoBoothServices = [
    {
      title: "Capture Timeless Moments",
      description:
        "Capture memories with our sleek and modern open style photo booth, perfect for any event!",
      icon: (
        <svg
          className="size-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M9 14l3-3 3 3 3-3 3 3-9 9-9-9 3-3 3 3 3-3z"></path>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 14l3-3 3 3 3-3 3 3-9 9-9-9 3-3 3 3 3-3z"
          ></path>
        </svg>
      ),
    },
    {
      title: "Capture Candid Moments",
      description:
        "Enjoy a unique open-air experience with our photo booth, perfect for capturing candid moments.",
      icon: (
        <svg
          className="size-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M3 3h18v18H3V3zm0 0l18 18"></path>
          <path d="M12 15l4-3-4-3v6z"></path>
        </svg>
      ),
    },
    {
      title: "Print Instantly",
      description:
        "Print your photos instantly with our high-quality photo booth, making sure everyone takes home a memory.",
      icon: (
        <svg
          className="size-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M5 12h14M12 5l7 7-7 7"
          ></path>
        </svg>
      ),
    },
    {
      title: "Share Digitally",
      description:
        "Share your photos instantly on social media or via email with our digital sharing options.",
      icon: (
        <svg
          className="size-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 20l9-5-9-5-9 5 9 5zm0-5l9-5-9-5-9 5 9 5zm0 0v10"
          ></path>
        </svg>
      ),
    },
  ];

  return (
    <>
      <Helmet>
        <title>
          OpenStyle Photography Services | Capture Your Unique Style
        </title>
        <meta
          name="description"
          content="Discover OpenStyle photography services that celebrate individuality. From fashion to editorial shoots, we bring your vision to life with creativity and precision."
        />
        <meta
          property="og:title"
          content="OpenStyle Photography Services | Capture Your Unique Style"
        />
        <meta
          property="og:description"
          content="Discover OpenStyle photography services that celebrate individuality. From fashion to editorial shoots, we bring your vision to life with creativity and precision."
        />
        <meta property="og:image" content="/assets/images/elegance-home.webp" />
        <meta
          property="og:url"
          content="https://www.eleganceimagery.com.au/openstyle"
        />
        <meta property="og:type" content="website" />
        <meta name="robots" content="index, follow" />{" "}
        {/* Directs search engines to index the page */}
        <meta property="og:site_name" content="Elegance Imagery" />{" "}
        {/* Optional: Adds the site name */}
        <meta property="og:locale" content="en_US" />
      </Helmet>
      <SecondHeader props={props} />
      <SideButtons />
      <section
        className="py-[130px] cover-background lg:py-[90px] md:py-[75px] sm:py-[50px]"
        style={{ backgroundImage: `url('/assets/images/elegance-home.jpg')` }}
      >
        {/* <div className="absolute top-0 left-0 w-full h-full bg-darkgray opacity-75"></div> */}
        <div
          className="absolute h-full w-full opacity-90 top-0 left-0"
          style={{
            background: "linear-gradient(#5C5C5CB2, #0F0F0FB2)",
          }}
        ></div>
        <Container>
          <Row className="items-center justify-center">
            <Col
              xl={6}
              lg={7}
              md={10}
              className="relative text-center font-serif"
            >
              <span className="block text-white opacity-60 mb-[5px] xs:leading-[20px]">
                Capture unforgettable moments with our Open Style Photo Booth!
              </span>
              <h1 className="text-white font-medium elegance-font text-[36px] leading-[49px] mb-0 sm:text-[28px] sm:leading-[40px]">
                Open Style photo booth Hire
              </h1>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-[15px] border-b border-[#ededed]">
        <Container>
          <Row className="items-center justify-center">
            <Col>
              <div className="breadcrumb font-serif mb-0 justify-start leading-none md:justify-center">
                <ul>
                  <li>
                    <Link aria-label="link for" to="/">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link aria-label="link for" to="/our-services">
                      Services
                    </Link>
                  </li>
                  <li>Booth Options</li>
                </ul>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      <section>
        <div className="max-w-screen-xl px-4 py-8 sm:px-6 sm:py-12 xl:px-8 xl:py-16">
          <div className="grid grid-cols-2 md:grid-cols-1 gap-y-8 xl:grid-cols-2 xl:items-center xl:gap-x-16">
            <div className="mx-auto max-w-xl text-center xl:mx-0 ltr:xl:text-left rtl:xl:text-right">
              <h2 className="text-[35px] font-bold sm:text-4xl text-black">
                Open Style photo booth Hire
              </h2>
              <p className="mt-2 text-gray-600">
                Elevate your event with our Open Style Photo Booth Hire, perfect
                for weddings, corporate functions, and parties. This modern
                setup allows guests to capture high-quality photos in a fun,
                open environment. With customizable backdrops, instant prints,
                and social media sharing options, your guests will have a
                memorable experience. Whether it's a small gathering or a grand
                celebration, our photo booth brings entertainment and creates
                lasting memories.
              </p>
              <a
                href="/home-booking"
                className="mt-8 inline-block rounded bg-black px-12 py-3 text-sm font-medium text-white transition hover:bg-gray-200 focus:outline-none focus:ring focus:bg-gray-500"
              >
                Book now
              </a>
            </div>
            <div className="grid grid-cols-2 xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-2 gap-4 sm:grid-cols-1">
              {photoBoothServices.map((service, index) => (
                <OpenStyleCard key={index} service={service} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <FooterStyle01 theme="dark" className="text-slateblue bg-[#262b35]" />
    </>
  );
};

export default OpenStyle;
