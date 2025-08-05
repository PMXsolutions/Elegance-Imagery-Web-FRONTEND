import React, { useEffect } from "react";
import { motion } from "framer-motion";

import useDataStore from "../../../../store/useDataStore";
import { Link } from "react-router-dom";
import ImageSkeleton from "../Loader/image";

const PortfolioCom = () => {
  const { fetchGallery, loadingGallery, galleryImages } = useDataStore();

  useEffect(() => {
    fetchGallery();
  }, []);

  const galleryData = galleryImages?.sort(
    (a, b) =>
      new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime()
  );

  return (
    <section className="text-center py-16 px-4 container">
      <h2 className="text-lg font-semibold uppercase tracking-wide text-gray-800 mb-4">
        Latest Works
      </h2>
      <p className="text-gray-500 max-w-xl mx-auto mb-12">
        Discover our recent projects, where we blend artistry and vision to
        create timeless images. Each shot reflects our dedication to capturing
        moments that tell a unique story.
      </p>

      {galleryData.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {galleryData?.slice(0, 6).map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true, amount: 0.2 }}
              // className="rounded-lg overflow-hidden transition-transform duration-300"
              // key={item.id}
              className="relative group overflow-hidden shadow"
            >
              {/* Image */}

              {loadingGallery ? (
                <div className="grid grid-cols-4 sm:grid-cols-1 lg:grid-cols-3 gap-4 p-4">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <ImageSkeleton key={i} className="w-full h-[279.61px]" />
                  ))}
                </div>
              ) : (
                <div className="h-[290.61px]">
                  {item.isImage ? (
                    <img
                      src={item?.imageUrl}
                      alt={`Portfolio ${item.galleryId}`}
                      className="w-full h-full object-cover transition-transform duration-300
      transform group-hover:scale-105"
                      style={{ objectPosition: "50% 5%" }}
                    />
                  ) : item.isVideo ? (
                    <video
                      poster="/assets/vid.png"
                      src={item?.content_URL}
                      controls
                      className="w-full h-full object-cover rounded-md"
                      style={{ objectPosition: "center" }}
                    />
                  ) : null}
                </div>
              )}

              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="text-center text-white">
                  <h3 className="text-lg font-semibold">{item.category}</h3>
                  <p className="text-sm mt-1">View Details</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
      <div className="py-8">
        <Link
          className=" font-medium text-white py-2 px-8 rounded-md bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 transition-all duration-300"
          to="/home-gallery"
        >
          View Gallery
        </Link>
      </div>
    </section>
  );
};

export default PortfolioCom;
