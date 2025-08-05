import React, { useEffect } from "react";
import img from "../../../../Assets/img/bg/elegance-side.jpg";
import useDataStore from "../../../../store/useDataStore";

const AboutUs = () => {
  const {
    fetchAllFrontImages,
    loadingAllFrontImages,
    errorFrontImages,
    allFrontImages,
  } = useDataStore();

  useEffect(() => {
    fetchAllFrontImages();
  }, []);

  return (
    <section>
      <div className="mx-auto max-w-screen-xl py-4 sm:py-12 xl:py-16">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-1 xl:grid-cols-2 xl:gap-16 bg-[#F9F9F9]">
          <div className=" w-full text-center lg:text-left mb-8 xl:mb-0 p-24 sm:p-8">
            <h2 className="text-sm font-medium text-gray-600 uppercase mb-24 sm:mb-12">
              About Us
            </h2>
            <h3
              className="text-xlg font-semibold sm:text-md
            uppercase tracking-widest scale-105 mb-3 text-gray-800"
            >
              Burning with the Idea
            </h3>
            <p className="text-gray-600 mb-24 sm:mb-10 ">
              creative lifestyle photo studio making emotional photography
              communicate a story. Your time is limited, so don't waste it
              living someone else's life. Don’t be trapped by dogma – which is
              living with the results of other people’s thinking. Don’t let the
              noise of others' opinions drown out your own inner voice. And most
              important, have the courage to follow your heart and intuition.
              They somehow already know what you truly want to become.
              Everything else is secondary.
            </p>
            <button className="text-gray-800 text-sm font-medium underline hover:text-gray-600">
              &#9734; Read the Story
            </button>
          </div>
          <div className="w-full h-[610px]">
            <img
              src={`${allFrontImages[0]?.image1 || img}`}
              alt="Photographer with camera"
              className="w-full h-full object-cover"
              style={{ objectPosition: "50% 20%" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
