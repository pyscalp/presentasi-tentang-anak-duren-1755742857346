import React from 'react';
import { motion } from 'framer-motion';
import TeamCard from '../components/TeamCard';
import { Building, Globe, Heart, Users } from 'lucide-react';

/**
 * About Us page component.
 * @returns {JSX.Element}
 */
const About = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const teamMembers = [
    {
      image: 'https://via.placeholder.com/150/4CAF50/FFFFFF?text=CEO', // Placeholder image
      name: 'Budi Santoso',
      role: 'CEO & Founder',
      description: 'Visioner di balik Anak Duren, dengan pengalaman puluhan tahun di industri pertanian.',
    },
    {
      image: 'https://via.placeholder.com/150/FFC107/FFFFFF?text=CTO', // Placeholder image
      name: 'Siti Aminah',
      role: 'Chief Technology Officer',
      description: 'Ahli inovasi teknologi pertanian dan pengembangan produk durian.',
    },
    {
      image: 'https://via.placeholder.com/150/795548/FFFFFF?text=CMO', // Placeholder image
      name: 'Joko Susilo',
      role: 'Chief Marketing Officer',
      description: 'Pakar strategi pasar dan branding untuk produk-produk durian premium.',
    },
    {
      image: 'https://via.placeholder.com/150/8BC34A/FFFFFF?text=COO', // Placeholder image
      name: 'Dewi Lestari',
      role: 'Chief Operations Officer',
      description: 'Mengelola operasional harian dengan efisiensi tinggi dan standar kualitas.',
    },
  ];

  return (
    <div className="bg-background py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section for About */}
        <motion.section
          className="text-center mb-16"
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <h1 className="text-4xl lg:text-5xl font-bold text-neutral mb-4">
            Tentang <span className="text-primary">Anak Duren</span>
          </h1>
          <p className="text-lg text-neutral-light max-w-3xl mx-auto">
            Kami adalah perusahaan yang berdedikasi untuk mengembangkan potensi penuh durian, dari budidaya berkelanjutan hingga inovasi produk yang lezat.
          </p>
        </motion.section>

        {/* Company Story */}
        <motion.section
          className="mb-16 bg-white p-8 rounded-lg shadow-md"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <h2 className="text-3xl font-bold text-neutral mb-6 text-center">Kisah Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-neutral-light leading-relaxed mb-4">
                Didirikan pada tahun 20XX, Anak Duren bermula dari kecintaan mendalam terhadap "Raja Buah" ini. Kami melihat potensi besar durian tidak hanya sebagai buah, tetapi sebagai fondasi untuk berbagai inovasi. Dari kebun kecil yang dikelola dengan hati, kami tumbuh menjadi perusahaan yang berkomitmen pada kualitas, keberlanjutan, dan kepuasan pelanggan.
              </p>
              <p className="text-neutral-light leading-relaxed">
                Setiap "anak duren" yang kami tanam adalah janji untuk masa depan yang lebih hijau dan lebih manis. Kami berinvestasi dalam riset dan pengembangan untuk memastikan bibit unggul, praktik budidaya terbaik, dan produk olahan yang mempertahankan esensi rasa durian asli.
              </p>
            </div>
            <div className="flex justify-center">
              <img
                src="https://via.placeholder.com/500x300/4CAF50/FFFFFF?text=Our+Story"
                alt="Our Story"
                className="rounded-lg shadow-lg w-full max-w-md"
                loading="lazy"
              />
            </div>
          </div>
        </motion.section>

        {/* Values & Mission */}
        <motion.section
          className="mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <h2 className="text-3xl font-bold text-neutral mb-8 text-center">Nilai & Misi Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div variants={itemVariants} className="flex flex-col items-center text-center bg-white p-6 rounded-lg shadow-md">
              <Heart size={48} className="text-primary mb-4" />
              <h3 className="text-xl font-semibold text-neutral mb-2">Kualitas</h3>
              <p className="text-neutral-light">Kami berkomitmen untuk menghasilkan durian dan produk olahan dengan standar kualitas tertinggi.</p>
            </motion.div>
            <motion.div variants={itemVariants} className="flex flex-col items-center text-center bg-white p-6 rounded-lg shadow-md">
              <Globe size={48} className="text-primary mb-4" />
              <h3 className="text-xl font-semibold text-neutral mb-2">Keberlanjutan</h3>
              <p className="text-neutral-light">Menerapkan praktik pertanian ramah lingkungan untuk masa depan yang lebih baik.</p>
            </motion.div>
            <motion.div variants={itemVariants} className="flex flex-col items-center text-center bg-white p-6 rounded-lg shadow-md">
              <Users size={48} className="text-primary mb-4" />
              <h3 className="text-xl font-semibold text-neutral mb-2">Inovasi</h3>
              <p className="text-neutral-light">Terus berinovasi dalam budidaya dan pengembangan produk durian.</p>
            </motion.div>
          </div>
        </motion.section>

        {/* Our Team */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <h2 className="text-3xl font-bold text-neutral mb-8 text-center">Tim Kami</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <TeamCard key={index} {...member} />
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default About;