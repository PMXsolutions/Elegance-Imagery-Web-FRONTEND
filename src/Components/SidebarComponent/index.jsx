import React, { useState } from "react";
import Header, { CollapsibleMenu } from "../Header/Header";
import { IoMenuOutline } from "react-icons/io5";
import { Col, Container, Row, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";
import ReactCustomScrollbar from "../ReactCustomScrollbar";
import SocialIcons from "../SocialIcon/SocialIcons";
import bg12 from "../../Assets/img/bg/elegance-bg-sm.jpg";

const socialIconsData = [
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

const SidebarComponent = () => {
  const [show, setShow] = useState(false);

  return (
    <Header
      topSpace={{ md: true }}
      className="left-menu-modern-sidebar fixed top-0 left-0 z-10 md:w-full md:h-auto"
    >
      <div className="bg-black sidebar-nav-action h-[100vh] md:h-auto w-[65px] md:w-full py-[30px] flex flex-col md:flex-row md:justify-between md:px-[30px] md:py-[15px] sm:px-[15px]">
        <Col className="flex justify-center md:justify-start">
          <Link aria-label="header logo" to="/">
            <img
              width={30}
              height={35}
              className="max-h-[36px]"
              alt=""
              src={`${bg12}`}
            />
          </Link>
        </Col>
        <Col className="flex items-center justify-center xs:justify-end">
          <Navbar className="inline-block" variant="dark">
            {/* <h1 onClick={() => setShow(!show)}>Helllo</h1> */}
            <div onClick={() => setShow(!show)}>
              <Link
                aria-label="link for"
                to="#"
                onClick={(e) => e.preventDefault()}
                className="nav-icon"
              >
                <IoMenuOutline size={30} />
              </Link>
            </div>
            <div
              className={`left-menu-wrapper flex items-center w-[380px] banner-bg hover:bg-darkgray md:hover:bg-[#000] transition-default fixed top-[var(--header-height)] left-[65px] md:left-0 xs:w-full -z-10 h-[calc(100vh-var(--header-height))]${
                show ? " show" : ""
              }`}
            >
              <div className="col-12 h-full px-[3.5rem] sm:px-4">
                <ReactCustomScrollbar
                  className="pl-[15px]"
                  theme="light"
                  autoHide
                >
                  <div>
                    <CollapsibleMenu
                      className="w-full mx-auto xs:px-[15px]"
                      theme="light"
                    />
                  </div>
                </ReactCustomScrollbar>
              </div>
            </div>
          </Navbar>
        </Col>
        <Col className="flex flex-col justify-end md:flex-row xs:hidden">
          <SocialIcons
            size="xs"
            theme="social-icon-style-01"
            className="flex-col md:flex-row justify-center"
            iconColor="light"
            data={socialIconsData}
          />
        </Col>
      </div>
    </Header>
  );
};

export default SidebarComponent;
