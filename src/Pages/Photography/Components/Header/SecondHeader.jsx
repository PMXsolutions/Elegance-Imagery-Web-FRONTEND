import React from "react";
import {
  Header,
  HeaderNav,
  Menu,
  Topbar,
} from "../../../../Components/Header/Header";
import SideButtons from "../../../../Components/SideButtons";
import bg12 from "../../../../Assets/img/bg/e.jpg";
import { Link } from "react-router-dom";
import { Col, Container, Navbar, Row } from "react-bootstrap";
import SocialIcons from "../../../../Components/SocialIcon/SocialIcons";

function SecondHeader({ props }) {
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
      <Header topSpace={{ desktop: true }} type="reverse-scroll">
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
                  size="xs"
                  data={SocialIconsData.slice(0, 4)}
                />
              </Col>
              <Col xs="auto" className="py-[3px] text-sm">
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
          fluid="fluid"
          theme="light"
          bg="white"
          menu="light"
          className="px-[35px] py-[0px] md:px-0"
          containerClass="sm:px-0"
        >
          <Col className="col-auto col-sm-6 col-lg-2 me-auto ps-lg-0">
            <Link aria-label="header logo" className="flex items-center" to="/">
              <Navbar.Brand className="inline-block p-0 m-0">
                <img
                  className="default-logo rounded-full"
                  width={120}
                  loading="lazy"
                  src={`${bg12}`}
                  data-rjs="../../../../Assets/img/bg/elegance-logo1.png"
                  alt="logo"
                />

                <img
                  className="alt-logo rounded-full"
                  width={120}
                  loading="lazy"
                  src={`${bg12}`}
                  data-rjs="../../../../Assets/img/bg/elegance-logo1.png"
                  alt="logo"
                />

                <img
                  className="mobile-logo rounded-full p-2"
                  width={120}
                  loading="lazy"
                  src={`${bg12}`}
                  data-rjs="../../../../Assets/img/bg/elegance-logo1.png"
                  alt="logo"
                />
              </Navbar.Brand>
            </Link>
          </Col>
          <div className="col-auto hidden order-last md:block">
            <Navbar.Toggle className="md:ml-[10px] sm:ml-0">
              <span className="navbar-toggler-line"></span>
              <span className="navbar-toggler-line"></span>
              <span className="navbar-toggler-line"></span>
              <span className="navbar-toggler-line"></span>
            </Navbar.Toggle>
          </div>
          <Navbar.Collapse className="col-auto px-0 justify-end">
            <Menu {...props} />
          </Navbar.Collapse>
        </HeaderNav>
      </Header>
      {/* Header End */}
      <SideButtons />
    </>
  );
}

export default SecondHeader;
