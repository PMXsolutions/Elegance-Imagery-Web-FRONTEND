import React from "react";

const ServiceSection = () => {
  return (
    <section id="services" className="py-12 bg-white">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Professional Photoshoots</h3>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </div>
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Event Photography</h3>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </div>
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Creative Portraits</h3>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
