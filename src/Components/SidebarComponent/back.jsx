import React, { useState } from "react";
import Header from "../Header/Header";
import { Col, Navbar } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import SocialIcons from "../SocialIcon/SocialIcons";
import bg12 from "../../Assets/img/bg/e.jpg";
import { MdArrowBack } from "react-icons/md";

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

const SidebarBackComponent = () => {
  const navigate = useNavigate();

  return (
    <Header
      topSpace={{ md: true }}
      className="left-menu-modern-sidebar fixed top-0 left-0 z-10 md:w-full md:h-auto"
    >
      <div className="bg-black sidebar-nav-action h-[100vh] md:h-auto w-[65px] md:w-full py-[30px] flex flex-col md:flex-row md:justify-between md:px-[30px] md:py-[15px] sm:px-[15px]">
        <Col className="flex justify-center md:justify-start">
          <Link aria-label="header logo" to="/">
            <img
              width={50}
              height={50}
              className="max-h-[36px] rounded-md"
              alt=""
              src={`${bg12}`}
            />
          </Link>
        </Col>
        <Col className="flex items-center justify-center xs:justify-end">
          <Navbar className="inline-block" variant="dark">
            {/* <h1 onClick={() => setShow(!show)}>Helllo</h1> */}
            <div>
              <button
                aria-label="button for"
                onClick={() => navigate("/")}
                className="nav-icon"
              >
                <MdArrowBack size={30} />
              </button>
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

export default SidebarBackComponent;
