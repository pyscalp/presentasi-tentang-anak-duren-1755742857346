import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from './Card'; // Reusing the Card component for gallery items
import { X } from 'lucide-react';

/**
 * Gallery grid component with image display and simple lightbox.
 * @param {object} props - Component props.
 * @param {Array<string>} props.images - Array of image paths.
 * @returns {JSX.Element}
 */
const GalleryGrid = ({ images }) => {
  const [selectedImage, setSelectedImage] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {images.map((image, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="cursor-pointer"
              onClick={() => setSelectedImage(image)}
            >
              <Card className="p-0 overflow-hidden">
                <img
                  src={image}
                  alt={`Durian Gallery Image ${index + 1}`}
                  className="w-full h-48 object-cover rounded-t-lg"
                  loading="lazy"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-neutral">Durian View {index + 1}</h3>
                  <p className="text-sm text-neutral-light">Koleksi terbaik kami.</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-3xl max-h-[90vh] bg-white rounded-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
            >
              <button
                className="absolute top-4 right-4 text-white bg-neutral-dark p-2 rounded-full hover:bg-neutral-light transition-colors"
                onClick={() => setSelectedImage(null)}
                aria-label="Close image"
              >
                <X size={24} />
              </button>
              <img
                src={selectedImage}
                alt="Selected Durian Image"
                className="w-full h-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default GalleryGrid;