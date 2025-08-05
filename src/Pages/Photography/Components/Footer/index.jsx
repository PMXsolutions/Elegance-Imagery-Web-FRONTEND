import React from "react";
import SocialIcons from "../../../../Components/SocialIcon/SocialIcons";
import FooterMenu, { Footer } from "../../../../Components/Footers/Footer";
import { Col, Container, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import Logo from "../../../../Assets/img/bg/e.jpg";
import FooterData from "../../../../Components/Footers/FooterData";

const FooterMenuData = [FooterData[0], FooterData[3]];
const iconData = [
  {
    color: "#cc754c",
    link: "https://web.facebook.com/people/Elegance-Imagery/61558723973336/?_rdc=1&_rdr",
    icon: "fab fa-facebook-f",
  },
  {
    color: "#cc754c",
    link: "https://www.instagram.com/elegance_imagery/",
    icon: "fab fa-instagram",
  },
  {
    color: "#cc754c",
    link: "https://twitter.com/",
    icon: "fab fa-twitter",
  },
];
function FooterComp() {
  return (
    <div>
      {" "}
      <Footer
        parallax={{ desktop: false, md: false }}
        theme="dark"
        className="creative-footer border-t border-[#ffffff1a]"
      >
        <div className="pt-[9%] lg:py-[8%] md:py-[50px]">
          <Container>
            <Row className="justify-start md:text-start">
              <Col
                xl={{ span: 3, order: 0 }}
                md={6}
                sm={{ span: 6, order: 1 }}
                className="lg:mb-[50px] xs:mb-[25px]"
              >
                <Link
                  aria-label="Follow"
                  to="/"
                  className="mb-[40px] block p-1 bg-white rounded-full w-14"
                >
                  <img
                    src={`${Logo}`}
                    alt="logo"
                    width="45"
                    height="52"
                    className="max-h-min rounded-full"
                  />
                </Link>
                <p className="font-serif font-light w-[85%] mb-0 md:w-[80%] sm:w-[85%] text-xlg leading-[36px] -tracking-[0.5px] xs:w-11/12 text-[#828282] lg:text-lg lg:leading-[26px]">
                  Capturing moments that tell your story through the art of
                  photography.
                </p>
              </Col>
              <FooterMenu
                data={FooterMenuData}
                // data={[]}
                xl={{ span: 2, order: 0, offset: 1 }}
                sm={{ span: 6, order: 3 }}
                titleClass="uppercase"
                className="xs:mb-[25px]"
              />
              <Col
                xs={11}
                xl={{ span: 2, offset: 1, order: 0 }}
                md={6}
                sm={{ span: 6, order: 2 }}
              >
                <span className="font-serif tracking-[2px] uppercase font-medium block text-white mb-[30px] text-left">
                  Follow us
                </span>
                <SocialIcons
                  theme="social-icon-style-01"
                  className="justify-start flex"
                  size="xs"
                  iconColor="light"
                  data={iconData}
                />
              </Col>
            </Row>
          </Container>
        </div>
        <div className="py-[8%] xs:pt-0 xs:px-0">
          <Container>
            <Row>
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
              <Col
                sm={{ span: 12, order: 1 }}
                md={{ span: 6, order: 2 }}
                xs={{ order: 1 }}
                className="sm:mb-[15px]"
              ></Col>
            </Row>
          </Container>
        </div>
      </Footer>
    </div>
  );
}

export default FooterComp;
