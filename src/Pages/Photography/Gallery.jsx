import React from "react";
import { Col, Container, Row } from "react-bootstrap";

import GalleryGrid from "./GalleryGrid";
import SecondHeader from "./Components/Header/SecondHeader";
import Section from "./Components/Header/Section";
import FooterStyle01 from "../../Components/Footers/FooterStyle01";

const GalleryPage = (props) => {
  return (
    <div style={props.style}>
      {/* <SecondHeader1 props={props} /> */}
      {/* Header Start */}
      <SecondHeader props={props} />
      {/* Header End */}
      {/* <Section
        title={"Gallery"}
        caption={" Unfiltered Joy, Expertly Captured  "}
      /> */}
      <section className="pt-0 pb-[130px] lg:pb-[90px] md:pb-[75px] sm:pb-[50px] relative md:px-[3%] sm:px-0 lg:py-[90px] md:py-[75px] sm:py-[50px] overflow-hidden">
        <Container fluid>
          <GalleryGrid />
        </Container>
      </section>

      {/* footer Start */}
      <FooterStyle01 theme="dark" className="text-slateblue bg-[#262b35]" />
      {/* footer End */}
    </div>
  );
};

export default GalleryPage;
