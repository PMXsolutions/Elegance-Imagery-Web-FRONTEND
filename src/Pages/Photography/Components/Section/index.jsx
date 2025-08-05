import React from "react";
import circle from "../../../../Assets/img/bg/elegance-circle.jpg";
import circle2 from "../../../../Assets/img/bg/elegance-circle2.jpg";
import circle3 from "../../../../Assets/img/bg/elegance-circle3.jpg";

const Specialities = () => {
  const specialities = [
    {
      image: circle,
      title: "OPEN STYLE PHOTO BOOTH",
      description:
        "Capture unforgettable moments with a sleek, open-air setup, perfect for any event.",
    },
    {
      image: circle2,
      title: "360 VIDEO BOOTH",
      description:
        "Experience immersive, 360-degree videos that bring events to life from every angle.",
    },
    {
      image: circle3,
      title: "CUSTOMER SATISFACTION",
      description:
        "We prioritize satisfaction, ensuring every client’s vision is brought to life beautifully.",
    },
  ];

  return (
    <section className="text-center py-16 px-4 container">
      <h2 className="text-lg font-semibold uppercase tracking-wide text-gray-800 mb-4">
        Our Specialities
      </h2>
      <p className="text-gray-500 max-w-xl mx-auto mb-12">
        We bring artistry and passion to every shot, ensuring each image tells a
        story. From elegant portraits to stunning landscapes, we capture
        timeless memories with a commitment to quality and detail.
      </p>
      <div className="grid grid-cols-3 md:grid-cols-1 xl:grid-cols-3 gap-8">
        {specialities.map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden mb-6">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-md font-semibold uppercase mb-3 text-black">
              {item.title}
            </h3>
            <p className="text-gray-600 text-sm">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Specialities;
