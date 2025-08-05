import React from "react";

// Libraries
import { Col, Container, Row } from "react-bootstrap";
import { Outlet } from "react-router-dom";

// Components
import FooterStyle01 from "../../Components/Footers/FooterStyle01";
import img from "../../Assets/img/bg/about2.jpg";

// Data
import SecondHeader1 from "./Components/Header";
import { Helmet } from "react-helmet";

const AboutComp = (props) => {
  return (
    <div>
      <Helmet>
        <title>About Us | Elegance Imagery</title>
        <meta
          name="description"
          content="Learn about Elegance Imagery, a team of passionate photographers dedicated to capturing stunning moments. Our mission is to provide high-quality photography services that tell your unique story."
        />
        <meta
          name="keywords"
          content="about us, photography team, professional photographers, photography business, photography services, capturing moments"
        />
        <meta property="og:title" content="About Us | Elegance Imagery" />
        <meta
          property="og:description"
          content="Discover the story behind Elegance Imagery, a team of skilled photographers who are passionate about turning every moment into a beautiful memory. Learn more about our journey and our vision for photography."
        />
        <meta property="og:image" content="/assets/images/about.webp" />
        <meta
          property="og:url"
          content="https://www.eleganceimagery.com.au/about-us"
        />
        <meta property="og:type" content="website" />
        <meta name="robots" content="index, follow" />{" "}
        {/* Directs search engines to index the page */}
        <meta property="og:site_name" content="Elegance Imagery" />{" "}
        {/* Optional: Adds the site name */}
        <meta property="og:locale" content="en_US" />
      </Helmet>

      <Outlet />
      {/* Header Start */}
      <SecondHeader1 props={props} />
      {/* Header End */}
      {/* Section Start */}
      <section
        className="py-[180px] cover-background lg:py-[90px] md:py-[75px] sm:py-[50px]"
        style={{
          backgroundImage: `url(/assets/images/about.jpg)`,
          backgroundPosition: "50% 30%",
        }}
      >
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
              <h1 className="text-white font-medium elegance-font tracking-widest scale-105 text-[36px] leading-[49px] mb-0 sm:text-[28px] sm:leading-[40px]">
                About Us
              </h1>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-28 px-36 xl:px-36 md:px-10">
        <h2 className="text-[35px] xl:text-[35px] sm:text-lg font-semibold tracking-wide text-gray-800 mb-4">
          At Elegancy Imagery, we do things differently.
        </h2>

        <div className="flex gap-8 xl:gap-8 md:gap-4 sm:flex-wrap sm:gap-1">
          <div className="">
            <p className="max-w-xl text-gray-800">
              Our longevity in this business means we have learnt a thing or two
              about creating a timeless and memorable photo. Our deep ties to
              our heritage fused with our modern, contemporary approach to
              photography is your assurance of superior service and a quality
              product.
            </p>
          </div>
          <div className="">
            <p className="max-w-xl text-gray-800">
              Our experience in the industry has taught us the art of crafting
              photos that stand the test of time. By blending our rich heritage
              with a fresh, contemporary approach, we guarantee exceptional
              service and deliver stunning, high-quality results that leave a
              lasting impression
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-screen-xl">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-1 xl:grid-cols-2 xl:gap-16 bg-[#F9F9F9]">
            <div className=" w-full lg:text-left mb-8 xl:mb-0 p-24 sm:p-8">
              <h3
                className="text-xlg font-semibold sm:text-md
             tracking-widest mb-3 text-gray-800"
              >
                We do everything in-house, safeguarding your security and
                quality assurance.
              </h3>
              <div className="space-y-2">
                <p className="text-gray-600 ">
                  At our studio, every step of the photography process is
                  handled in-house, ensuring full control over quality and
                  consistency. From capturing the perfect shot to the final
                  edit, we dedicate ourselves to creating images that reflect
                  your unique story, all while maintaining the highest standards
                  of excellence.
                </p>
                <p className="text-gray-600 ">
                  Your memories are precious, and we take their security
                  seriously. By keeping everything in-house, we safeguard your
                  images and protect your privacy. With no third-party
                  involvement, you can trust that your photos are in safe hands
                  from start to finish.
                </p>
                <p className="text-gray-600 ">
                  By managing every aspect of production internally, we ensure
                  that every photo meets our exacting standards. Our team of
                  skilled professionals works collaboratively to deliver
                  flawless results, so you receive a finished product that
                  exceeds expectations and captures life's moments beautifully.
                </p>
              </div>
            </div>
            <div className="w-full h-[610px]">
              <img
                src={`${img}`}
                alt="Photographer with camera"
                className="w-full h-full object-cover object-top"
                // style={{ objectPosition: "90% 20%" }}
              />
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-screen-xl">
          <div className=" ">
            <div className=" w-full text-center lg:text-left py-52">
              <h3
                className="text-xlg font-semibold sm:text-md
            uppercase tracking-widest mb-3 text-gray-800 px-14"
              >
                We are proud to capture memorable moments of families through
                timeless and creative photography.
              </h3>
              <p className="text-gray-800 ">
                Using first-class equipment, our family of professional
                photographers bring expertise along with empathy and
                understanding to your photo day.
              </p>
              {/* <button className="text-gray-800 text-sm font-medium underline hover:text-gray-600">
                &#9734; Read the Story
              </button> */}
            </div>
          </div>
        </div>
      </section>

      {/* Section End */}

      {/* Footer Start */}
      <FooterStyle01 theme="dark" className="text-slateblue bg-[#262b35]" />
      {/* Footer End   */}
    </div>
  );
};

export default AboutComp;
