import React, { useEffect } from "react";
import { m, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import img from "../../../../Assets/img/bg/elegance-side2.jpg";
import camera from "../../../../Assets/img/bg/camera.png";
import brand from "../../../../Assets/img/bg/brand.png";
import video from "../../../../Assets/img/bg/video.png";
import market from "../../../../Assets/img/bg/market.png";
import useDataStore from "../../../../store/useDataStore";

const Services = () => {
  const {
    fetchAllFrontImages,
    loadingAllFrontImages,
    errorFrontImages,
    allFrontImages,
  } = useDataStore();

  useEffect(() => {
    fetchAllFrontImages();
  }, []);
  const photoBoothServices = [
    {
      title: "Photography",
      description: "Modern photo booth capturing moments with style.",
      img: camera,
    },
    {
      title: "Branding",
      description: "Open-air booth, perfect for capturing authentic shots.",
      img: brand,
    },
    {
      title: "Movies",
      description: "High-quality prints so everyone leaves with a memory.",
      img: video,
    },
    {
      title: "Marketing",
      description: "Instant sharing on social media and email options.",
      img: market,
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
    hover: { scale: 1.05 },
  };

  const OpenStyleCard = ({ service }) => {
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
        className="block p-4
            focus:outline-none focus:ring text-center outline-none"
        ref={ref}
        variants={cardVariants}
        initial="hidden"
        animate={controls}
        whileHover="hover"
        transition={{ duration: 0.9, ease: "easeInOut" }}
      >
        <span className="inline-block p-3">
          <img
            src={service.img}
            alt={`${service.title} icon`}
            className="w-10 h-10" // Adjust the size to fit your icon style
          />
        </span>

        <h3 className="mt-2 text-md font-semibold text-black uppercase tracking-widest">
          {service.title}
        </h3>

        <p className="sm:mt-1 block sm:text-sm sm:text-gray-600">
          {service.description}
        </p>
      </m.div>
    );
  };

  return (
    <section>
      <div className="mx-auto max-w-screen-xl py-4 sm:py-12 xl:py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-1 xl:grid-cols-2 xl:gap-16 bg-[#F9F9F9]">
          <div className="w-full md:order-last">
            <img
              src={`${allFrontImages[0]?.image2 || img}`}
              alt="Service Image"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-2 xl:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 p-14 lg:p-5">
            {photoBoothServices.map((service, index) => (
              <OpenStyleCard key={index} service={service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
