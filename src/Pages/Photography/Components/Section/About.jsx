import React from "react";
import { motion } from "framer-motion";
import circle2 from "../../../../Assets/img/bg/elegance-member2.webp";
import b2 from "../../../../Assets/img/bg/about1.webp";
import b3 from "../../../../Assets/img/bg/about2.webp";
import b4 from "../../../../Assets/img/bg/elegance-circle3.webp";

const AboutSection2 = () => {
  const specialities = [
    {
      image: b2,
    },
    {
      image: circle2,
    },
    {
      image: b3,
    },
    {
      image: b4,
    },
  ];

  return (
    <section className="text-center sm:py-10">
      <div className="">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className=" overflow-hidden transition-transform duration-300"
        >
          <div className="grid grid-cols-3 md:grid-cols-1 xl:grid-cols-3">
            <div className="overflow-hidden">
              <img
                src={specialities[0].image}
                alt={specialities[0].image}
                className="w-full h-[400px] object-cover object-top"
              />
            </div>

            <div className="overflow-hidden">
              <img
                src={specialities[3].image}
                alt={specialities[3].image}
                className="w-full h-[400px] object-cover object-top"
              />
            </div>
            {/* <div className="overflow-hidden">
              <div
                className="block p-36
            focus:outline-none focus:ring text-center outline-none space-y-12"
              >
                <div className="flex justify-center items-center">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M11.0467 8.30667H22.02C21.4378 6.73955 20.5085 5.35467 19.232 4.152C17.9565 2.95022 16.5013 2.144 14.8667 1.73333L11.0467 8.30667ZM8.28667 10.9733L13.8267 1.46667C13.5822 1.42222 13.2782 1.38889 12.9147 1.36667C12.5511 1.34444 12.2462 1.33333 12 1.33333C10.5333 1.33333 9.16667 1.61111 7.90001 2.16667C6.63334 2.72222 5.51112 3.46667 4.53334 4.4L8.28667 10.9733ZM1.66667 14.6667H9.24001L3.80667 5.21067C3.02623 6.17244 2.41912 7.22044 1.98534 8.35467C1.55156 9.48889 1.33423 10.704 1.33334 12C1.33334 12.4667 1.36134 12.9169 1.41734 13.3507C1.47334 13.7844 1.55645 14.2231 1.66667 14.6667ZM9.18534 22.2667L12.9893 15.6933H1.97867C2.56179 17.2604 3.50001 18.6453 4.79334 19.848C6.08667 21.0507 7.55112 21.8569 9.18668 22.2667M12 22.6667C13.4667 22.6667 14.8333 22.3889 16.1 21.8333C17.3667 21.2778 18.4889 20.5333 19.4667 19.6L15.7133 13.0267L10.2253 22.4827C10.4698 22.544 10.76 22.5902 11.096 22.6213C11.432 22.6524 11.7333 22.6676 12 22.6667ZM20.1947 18.7893C20.9058 17.8782 21.4956 16.8302 21.964 15.6453C22.4325 14.4604 22.6667 13.2453 22.6667 12C22.6667 11.5333 22.6391 11.0836 22.584 10.6507C22.5289 10.2178 22.4453 9.77867 22.3333 9.33333H14.76L20.1947 18.7893ZM12 24C10.3485 24 8.7929 23.6844 7.33334 23.0533C5.87379 22.4213 4.60267 21.5636 3.52001 20.48C2.43734 19.3964 1.57956 18.1253 0.946674 16.6667C0.313785 15.208 -0.00177031 13.6524 7.46965e-06 12C7.46965e-06 10.3431 0.315563 8.78622 0.946674 7.32933C1.57867 5.87156 2.43645 4.60178 3.52001 3.52C4.60356 2.43822 5.87467 1.58044 7.33334 0.946667C8.7929 0.315556 10.3485 0 12 0C13.6569 0 15.2138 0.315556 16.6707 0.946667C18.1285 1.57867 19.3987 2.43644 20.4813 3.52C21.564 4.60356 22.4213 5.87333 23.0533 7.32933C23.6845 8.78711 24 10.344 24 12C24 13.6516 23.6845 15.2071 23.0533 16.6667C22.4213 18.1262 21.5636 19.3973 20.48 20.48C19.3965 21.5627 18.1267 22.4204 16.6707 23.0533C15.2147 23.6862 13.6578 24.0018 12 24Z"
                      fill="#FFA500"
                    />
                  </svg>
                </div>

                <p className="sm:mt-1 block sm:text-sm sm:text-gray-600 font-normal text-black">
                  Capturing moments with creativity and precision.
                </p>

                <p className="text-gray-900 font-bold">Leading with Vision</p>
              </div>
            </div> */}

            <div className="overflow-hidden">
              <img
                src={specialities[2].image}
                alt={specialities[2].image}
                className="w-full h-[400px] object-cover object-top"
              />
            </div>
          </div>
        </motion.div>
        {/* ))} */}
      </div>
    </section>
  );
};

export default AboutSection2;
