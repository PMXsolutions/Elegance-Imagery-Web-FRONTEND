import React, { memo, useState } from "react";

// Libraries
import { m } from "framer-motion";
import { TbBrandBooking } from "react-icons/tb";

const BookNowButton = () => {
  const [visible, setVisible] = useState(false);

  window.addEventListener("scroll", () => {
    const scrolled = document.documentElement.scrollTop;
    if (scrolled > 300) {
      setVisible(true);
    } else if (scrolled <= 300) {
      setVisible(false);
    }
  });

  return visible ? (
    <m.div
      className=" cursor-pointer bottom-[45px] right-[85px] md:right-[15px] top-auto z-[20] fixed"
      initial={{ opacity: 0, y: 50 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5 }}
    >
      {/* <a
        href="/home-booking"
        className="inline-block rounded bg-black p-2 text-sm 
        font-medium text-white transition hover:bg-gray-200 focus:outline-none focus:ring focus:bg-gray-500"
      >
        Book now
      </a> */}
      <a
        href="/home-booking"
        className="p-1 shadow-lg rounded-full border-2 bg-white border-black bg-brand w-[35px] h-[35px] flex items-center justify-center
      hover:-translate-y-[2px] hover:shadow-[0_0_30px_rgba(23,23,23,0.40)] transition-default"
      >
        <TbBrandBooking className="text-[33px] text-black" />
      </a>
    </m.div>
  ) : (
    <></>
  );
};

export default memo(BookNowButton);
