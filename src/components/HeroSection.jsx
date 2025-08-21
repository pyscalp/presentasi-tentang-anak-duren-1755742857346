import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Hero section component with animated headline and CTA.
 * @returns {JSX.Element}
 */
const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section
      className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: 'url(/images/hero-bg.svg)' }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div> {/* Overlay for text readability */}
      <div className="relative z-10 container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            <motion.span variants={textVariants} className="block">Masa Depan Durian</motion.span>
            <motion.span variants={textVariants} className="block text-secondary">Dimulai dari Sini</motion.span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-lg sm:text-xl mb-8 max-w-2xl mx-auto">
            Kami adalah pelopor dalam budidaya dan inovasi produk durian, membawa kualitas terbaik dari pohon hingga ke tangan Anda.
          </motion.p>

          <motion.div variants={itemVariants}>
            <Link to="/services">
              <Button variant="primary" className="inline-flex items-center gap-2">
                Jelajahi Layanan Kami
                <ArrowRight size={20} />
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;