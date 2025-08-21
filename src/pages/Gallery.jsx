import React, { useState } from 'react';
import { motion } from 'framer-motion';
import GalleryGrid from '../components/GalleryGrid';

/**
 * Gallery page component.
 * @returns {JSX.Element}
 */
const Gallery = () => {
  const allImages = [
    '/images/gallery-1.svg',
    '/images/gallery-2.svg',
    '/images/gallery-3.svg',
    '/images/gallery-4.svg',
    '/images/gallery-5.svg',
    '/images/gallery-6.svg',
    // Add more if needed
    '/images/gallery-1.svg',
    '/images/gallery-2.svg',
    '/images/gallery-3.svg',
  ];

  const categories = ['Semua', 'Budidaya', 'Produk Olahan', 'Panen'];
  const [activeCategory, setActiveCategory] = useState('Semua');

  // Simple filtering logic (for demonstration, all images are generic)
  const filteredImages = activeCategory === 'Semua' ? allImages : allImages.filter((_, index) => {
    // This is a placeholder for actual filtering based on image content/metadata
    // For now, it just cycles through images based on category index
    if (activeCategory === 'Budidaya') return index % 3 === 0;
    if (activeCategory === 'Produk Olahan') return index % 3 === 1;
    if (activeCategory === 'Panen') return index % 3 === 2;
    return true;
  });

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="bg-background py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section for Gallery */}
        <motion.section
          className="text-center mb-12"
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <h1 className="text-4xl lg:text-5xl font-bold text-neutral mb-4">
            Galeri <span className="text-primary">Anak Duren</span>
          </h1>
          <p className="text-lg text-neutral-light max-w-3xl mx-auto">
            Jelajahi visual perjalanan kami, dari kebun durian yang subur hingga produk inovatif yang kami hasilkan.
          </p>
        </motion.section>

        {/* Categories Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-colors duration-300
                ${activeCategory === category
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-neutral border border-gray-300 hover:bg-gray-100'
                }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <GalleryGrid images={filteredImages} />
      </div>
    </div>
  );
};

export default Gallery;