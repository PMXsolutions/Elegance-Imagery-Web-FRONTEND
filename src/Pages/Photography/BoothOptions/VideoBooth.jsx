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

const VideoBoothCard = ({ service }) => {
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
      className="block rounded-xl border border-gray-100 p-4 shadow-sm hover:border-gray-200 hover:ring-1
       hover:ring-gray-200 focus:outline-none focus:ring text-center"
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

const VideoBooth = (props) => {
  const videoBoothServices = [
    {
      title: "360 Video Capture",
      description:
        "Capture every angle of your event with our immersive 360-degree video experience.",
      icon: (
        <svg
          className="size-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="12" cy="12" r="10" strokeWidth="2"></circle>
          <path d="M12 8v8M8 12h8" strokeWidth="2"></path>
        </svg>
      ),
    },
    {
      title: "Instant Replay",
      description:
        "Watch your 360-degree video instantly with our quick playback feature, perfect for reliving the moment.",
      icon: (
        <svg
          className="size-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 5v5l3-3"></path>
          <circle cx="12" cy="12" r="10" strokeWidth="2"></circle>
        </svg>
      ),
    },
    {
      title: "HD Video Quality",
      description:
        "Experience high-definition video capture, ensuring your 360-degree videos are crisp and clear.",
      icon: (
        <svg
          className="size-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M4 4h16v16H4z" strokeWidth="2"></path>
          <path d="M10 9v6l5-3z" strokeWidth="2"></path>
        </svg>
      ),
    },
    {
      title: "Social Media Sharing",
      description:
        "Share your 360-degree videos instantly on social media, or save them to enjoy later.",
      icon: (
        <svg
          className="size-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 2L9 21l3-4 3 4L12 2z" strokeWidth="2"></path>
          <path d="M2 12h20" strokeWidth="2"></path>
        </svg>
      ),
    },
  ];

  return (
    <>
      <Helmet>
        <title>VideoBooth Services | Capture Every Moment in Motion</title>
        <meta
          name="description"
          content="Explore our VideoBooth services for dynamic event coverage. Perfect for weddings, parties, and corporate events. Let your guests create lasting video memories."
        />
        <meta
          name="keywords"
          content="VideoBooth services, event videography, dynamic video coverage, wedding videos, corporate video services"
        />
        <meta
          property="og:title"
          content="VideoBooth Services | Capture Every Moment in Motion"
        />
        <meta
          property="og:description"
          content="VideoBooth services, event videography, dynamic video coverage, wedding videos, corporate video services"
        />
        <meta property="og:image" content="/assets/images/videobooth.jpg" />
        <meta
          property="og:url"
          content="https://www.eleganceimagery.com.au/video-booth"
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
        style={{ backgroundImage: `url(/assets/images/videobooth.jpg)` }}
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
              <span className="block text-white opacity-60 mb-[5px] xs:leading-[20px] sm:text-xs">
                Experience immersive 360-degree videos with our 360 Video Booth!
              </span>
              <h1 className="text-white font-medium elegance-font text-[40px] leading-[49px] mb-0 sm:text-[28px] sm:leading-[40px]">
                360 Video Booth Hire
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
                360 Video Booth Hire
              </h2>
              <p className="mt-2 text-gray-600">
                Take your event to the next level with our 360 Video Booth!
                Ideal for weddings, corporate events, and parties, this
                cutting-edge booth captures immersive 360-degree videos,
                allowing guests to experience the fun from every angle. With
                instant replays, HD video quality, and seamless social media
                sharing options, your event will be unforgettable. Whether it's
                an intimate gathering or a large celebration, our 360 Video
                Booth adds excitement and helps create lasting memories.
              </p>
              <a
                href="/home-booking"
                className="mt-8 inline-block rounded bg-black px-12 py-3 text-sm font-medium text-white transition hover:bg-gray-200 focus:outline-none focus:ring focus:bg-gray-500"
              >
                Book now
              </a>
            </div>
            <div className="grid grid-cols-2 xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-2 gap-4 sm:grid-cols-1">
              {videoBoothServices.map((service, index) => (
                <VideoBoothCard key={index} service={service} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <FooterStyle01 theme="dark" className="text-slateblue bg-[#262b35]" />
    </>
  );
};

export default VideoBooth;
