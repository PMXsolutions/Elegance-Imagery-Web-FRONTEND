import React from "react";
import {
  Header,
  HeaderNav,
  Menu,
  Topbar,
} from "../../../../Components/Header/Header";
import SideButtons from "../../../../Components/SideButtons";
// import bg12 from "../../../../Assets/img/bg/elegance-logo1.png";
import bg12 from "../../../../Assets/img/bg/e.jpg";
import { Col, Container, Navbar, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import SocialIcons from "../../../../Components/SocialIcon/SocialIcons";

function SecondHeader1({ props }) {
  const SocialIconsData = [
    {
      color: "#3b5998",
      link: "https://web.facebook.com/people/Elegance-Imagery/61558723973336/?_rdc=1&_rdr",
      icon: "fab fa-facebook-f",
    },
    {
      color: "#fe1f49",
      link: "https://www.instagram.com/elegance_imagery/",
      icon: "fab fa-instagram",
    },
    {
      color: "#00aced",
      link: "https://twitter.com/",
      icon: "fab fa-twitter",
    },
  ];

  return (
    <>
      <Header
        className="header-with-topbar"
        topSpace={{ md: true }}
        type="reverse-scroll"
      >
        <Topbar className="bg-[#1e1e1ecc] px-[30px] md:px-[15px] sm:hidden">
          <Container fluid>
            <Row>
              <Col
                xs="auto"
                className="text-center items-center flex sm:text-start mr-auto pl-0"
              >
                <SocialIcons
                  theme="social-icon-style-01"
                  iconColor="light"
                  size="sm"
                  data={SocialIconsData.slice(0, 4)}
                />
              </Col>
              <Col xs="auto" className="py-[3px] text-md font-bold">
                <span className="py-[9px] px-[18px] inline-block text-white">
                  <i className="feather-phone-call text-white mr-[5px] text-md relative top-[3px]"></i>{" "}
                  +61 405 609 584
                </span>
                {/* <span className="py-[9px] pl-[18px] pr-[7px] md:pr-0 inline-block">
                  <i className="feather-map-pin text-white mr-[6px] text-md relative top-[1px]"></i>{" "}
                  401 Broadway, New York, USA
                </span> */}
              </Col>
            </Row>
          </Container>
        </Topbar>
        <HeaderNav
          theme="dark"
          expand="lg"
          fluid="fluid"
          className="py-[0px] border-b border-[#ffffff1a] px-[35px] md:px-[15px] md:py-[20px] sm:px-0"
          containerClass="md:pl-0"
        >
          <Col className="col-6 col-lg-2 me-auto ps-lg-0 px-[15px]">
            <Link aria-label="header logo" className="flex items-center" to="/">
              <Navbar.Brand className="inline-block p-0 m-0">
                <img
                  className="default-logo rounded-full"
                  width="111"
                  height="36"
                  loading="lazy"
                  src={`${bg12}`}
                  data-rjs="../../../../Assets/img/bg/elegance-logo1.png"
                  alt="logo"
                />
                {/* <h5
                  className=" rounded-full mt-3 bg-black text-white w-12 h-12 flex
                 items-center justify-center font-bold text-lg md:h-10"
                >
                  E
                </h5> */}
                {/* <h5
                  className="alt-logo rounded-full mt-2 bg-black text-white w-12 h-12 flex
                 items-center justify-center font-bold text-lg"
                >
                  E
                </h5> */}
                <img
                  className="alt-logo rounded-full"
                  width="111"
                  height="36"
                  loading="lazy"
                  src={`${bg12}`}
                  data-rjs="../../../../Assets/img/bg/elegance-logo1.png"
                  alt="logo"
                />
                <img
                  className="mobile-logo rounded-full "
                  width="111"
                  height="36"
                  loading="lazy"
                  src={`${bg12}`}
                  data-rjs="../../../../Assets/img/bg/elegance-logo1.png"
                  alt="logo"
                />
              </Navbar.Brand>
            </Link>
          </Col>
          <Navbar.Toggle className="order-last md:ml-[17px]">
            <span className="navbar-toggler-line"></span>
            <span className="navbar-toggler-line"></span>
            <span className="navbar-toggler-line"></span>
            <span className="navbar-toggler-line"></span>
          </Navbar.Toggle>
          <Navbar.Collapse className="col-auto px-0 justify-end">
            <Menu {...props} />
          </Navbar.Collapse>
          {/* <Col className="col-auto col-lg-2 text-end pe-0 font-size-0"></Col> */}
        </HeaderNav>
      </Header>
      {/* Header End */}
      <SideButtons />
    </>
  );
}

export default SecondHeader1;
