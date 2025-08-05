import React, { useEffect, useState } from "react";

// Libraries
import { Col, Container, Row } from "react-bootstrap";
import { Link as ScrollTo } from "react-scroll";

// Components
import { fadeIn } from "../../../Functions/GlobalAnimations";
import { m } from "framer-motion";

// Data
import { TestimonialsCarouselData9 } from "../../../Components/TestimonialCarousel/TestimonialsCarouselData";
import TestimonialsCarousel09 from "../../../Components/TestimonialCarousel/TestimonialsCarousel09";
import FooterStyle01 from "../../../Components/Footers/FooterStyle01";
import SecondHeader1 from "../Components/Header";
import Specialities from "../Components/Section";
import AboutUs from "../Components/Section/AboutUs";
import Here from "../Components/Section/Here";
import Services from "../Components/Section/Services";
import PortfolioCom from "../Components/Section/Portifolio";

const NewHome = (props) => {
  const [backgroundImageLoaded, setBackgroundImageLoaded] = useState(false);

  useEffect(() => {
    // Preload the background image
    const image = new Image();
    image.src = "/assets/images/elegance-home.jpg";
    image.onload = () => setBackgroundImageLoaded(true);
  }, []);

  return (
    <div>
      <SecondHeader1 props={props} />
      {/* Header End */}

      {/* Section Start */}
      <section
        className="p-0 cover-background"
        // style={{
        //   backgroundImage: `url(/assets/images/elegance-home.jpg)`,
        // }}
        style={{
          backgroundImage: backgroundImageLoaded
            ? `url(/assets/images/elegance-home.jpg)`
            : "none", // Avoid showing a broken image before loading
          transition: "background-image 0.3s ease-in-out", // Optional smooth transition
        }}
      >
        <div
          className="absolute h-full w-full opacity-90 top-0 left-0"
          style={{
            background: "linear-gradient(#5C5C5CB2, #0F0F0FB2)",
          }}
        ></div>
        <Container>
          <Row className="items-stretch justify-center full-screen md:h-[650px] sm:h-[450px]">
            <Col
              xl={6}
              lg={7}
              sm={8}
              className="relative page-title-extra-small text-center flex justify-center flex-col"
            >
              <h2 className="text-white elegance-font uppercase tracking-widest scale-105 font-normal leading-normal sm:leading-[45px] xs:leading-[45px] mb-0 text-shadow-extra-large">
                Elegance Imagery
              </h2>
              <ScrollTo
                to="about"
                offset={0}
                delay={0}
                spy={true}
                smooth={true}
                duration={800}
                className="absolute bottom-[50px] left-1/2 -translate-x-1/2 cursor-pointer"
              >
                <i className="ti-mouse text-[28px] text-white up-down-ani"></i>
              </ScrollTo>
            </Col>
          </Row>
        </Container>
      </section>
      {/* Section End */}

      <Specialities />
      <section id="about">
        <AboutUs />
      </section>
      <Here />
      <Services />
      <PortfolioCom />

      <m.section
        className="bg-lightgray py-[30px] lg:py-[95px] md:py-[70px] sm:py-[50px]"
        {...fadeIn}
      >
        <Container>
          <Row className="justify-center">
            <Col xl={6} lg={7} md={8} className="relative move-black">
              <TestimonialsCarousel09
                data={TestimonialsCarouselData9}
                className="our-story-testimonial"
                carouselOption={{
                  slidesPerView: 1,
                  loop: true,
                  navigation: true,
                }}
              />
            </Col>
          </Row>
        </Container>
      </m.section>

      {/* Footer Start */}
      <FooterStyle01
        theme="dark"
        className="bg-[#262b35] text-slateblue overflow-visible"
      />
      {/* Footer End */}
    </div>
  );
};

export default NewHome;
