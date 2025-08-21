import React from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import Card from '../components/Card';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { Package, Users, Image } from 'lucide-react';

/**
 * Home page component.
 * @returns {JSX.Element}
 */
const Home = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const servicesPreview = [
    {
      icon: Package,
      title: 'Bibit Unggul',
      description: 'Menyediakan bibit durian berkualitas tinggi dari varietas terbaik.',
      link: '/services',
    },
    {
      icon: Users,
      title: 'Konsultasi Budidaya',
      description: 'Pendampingan ahli untuk budidaya durian yang sukses dan berkelanjutan.',
      link: '/services',
    },
    {
      icon: Image,
      title: 'Produk Olahan',
      description: 'Inovasi produk durian lezat seperti dodol, es krim, dan lainnya.',
      link: '/services',
    },
  ];

  const testimonials = [
    {
      quote: 'Anak Duren memberikan bibit durian Musang King terbaik yang pernah saya tanam. Pertumbuhannya sangat memuaskan!',
      author: 'Pak Tani Jaya',
      role: 'Petani Durian Sukses',
      rating: 5,
    },
    {
      quote: 'Layanan konsultasi mereka sangat membantu. Saya sekarang lebih percaya diri dalam mengelola kebun durian saya.',
      author: 'Ibu Siti',
      role: 'Pebisnis Durian',
      rating: 4,
    },
    {
      quote: 'Produk olahan duriannya luar biasa! Rasa durian aslinya tetap terjaga, sangat direkomendasikan.',
      author: 'Bapak Agung',
      role: 'Pecinta Durian',
      rating: 5,
    },
  ];

  return (
    <div className="bg-background">
      <HeroSection />

      {/* Services Preview Section */}
      <section className="py-16 bg-section-gradient">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl lg:text-4xl font-bold text-neutral mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
          >
            Layanan <span className="text-primary">Unggulan Kami</span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {servicesPreview.map((service, index) => (
              <motion.div key={index} variants={itemVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
                <Card className="flex flex-col items-center p-6 text-center">
                  <div className="p-4 bg-primary text-white rounded-full mb-4">
                    <service.icon size={48} />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral mb-2">{service.title}</h3>
                  <p className="text-neutral-light mb-4 flex-grow">{service.description}</p>
                  <Link to={service.link}>
                    <Button variant="outline">Pelajari Lebih Lanjut</Button>
                  </Link>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl lg:text-4xl font-bold text-neutral mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
          >
            Apa Kata <span className="text-secondary">Klien Kami</span>
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <motion.h2
            className="text-3xl lg:text-4xl font-bold mb-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
          >
            Siap Memulai Perjalanan Durian Anda?
          </motion.h2>
          <motion.p
            className="text-lg mb-8 max-w-2xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
          >
            Hubungi kami hari ini untuk konsultasi gratis dan temukan bagaimana Anak Duren dapat membantu Anda mencapai kesuksesan.
          </motion.p>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
          >
            <Link to="/contact">
              <Button variant="secondary" className="text-neutral hover:bg-yellow-500">
                Hubungi Kami Sekarang
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;