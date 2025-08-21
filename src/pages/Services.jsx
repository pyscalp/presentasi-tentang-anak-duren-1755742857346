import React from 'react';
import { motion } from 'framer-motion';
import ServiceCard from '../components/ServiceCard';
import { Package, Users, Sprout, Leaf, TreePine, Factory } from 'lucide-react'; // Sprout, Leaf, TreePine, Factory are valid Lucide icons

/**
 * Services page component.
 * @returns {JSX.Element}
 */
const Services = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const servicesData = [
    {
      icon: Sprout,
      title: 'Penyediaan Bibit Unggul',
      description: 'Kami menyediakan bibit durian berkualitas tinggi dari varietas unggulan seperti Musang King, Black Thorn, dan Bawor, yang telah teruji adaptasi dan produktivitasnya.',
      price: 'Mulai Rp50rb',
      features: ['Varietas Bersertifikat', 'Tahan Penyakit', 'Garansi Pertumbuhan', 'Panduan Penanaman'],
    },
    {
      icon: Users,
      title: 'Konsultasi & Pelatihan Budidaya',
      description: 'Dapatkan bimbingan komprehensif dari ahli kami tentang teknik budidaya durian modern, mulai dari persiapan lahan, pemupukan, hingga pengendalian hama.',
      price: 'Mulai Rp500rb',
      features: ['Sesi Personal', 'Workshop Lapangan', 'Materi Edukasi', 'Dukungan Berkelanjutan'],
    },
    {
      icon: Leaf,
      title: 'Manajemen Kebun Durian',
      description: 'Layanan pengelolaan kebun durian secara profesional untuk memastikan kesehatan pohon dan hasil panen yang optimal. Cocok untuk investor dan pemilik lahan.',
      price: 'Negosiasi',
      features: ['Pemantauan Rutin', 'Perawatan Terpadu', 'Optimasi Panen', 'Laporan Berkala'],
    },
    {
      icon: Factory,
      title: 'Pengembangan Produk Olahan',
      description: 'Kami membantu mengembangkan dan memproduksi berbagai produk olahan durian inovatif, dari dodol, es krim, hingga pasta durian, dengan standar kualitas tinggi.',
      price: 'Sesuai Proyek',
      features: ['R&D Produk', 'Produksi Massal', 'Pengemasan', 'Sertifikasi Pangan'],
    },
    {
      icon: TreePine, // Using TreePine for plantation development
      title: 'Pengadaan Lahan & Penanaman',
      description: 'Bantuan dalam menemukan lahan yang cocok untuk perkebunan durian, serta layanan penanaman massal dengan metode yang efisien dan benar.',
      price: 'Sesuai Skala',
      features: ['Survei Lahan', 'Analisis Tanah', 'Penanaman Profesional', 'Perencanaan Tata Letak'],
    },
    {
      icon: Package,
      title: 'Distribusi & Pemasaran',
      description: 'Jaringan distribusi yang luas untuk produk durian segar maupun olahan Anda, serta strategi pemasaran yang efektif untuk menjangkau pasar yang lebih luas.',
      price: 'Bagi Hasil',
      features: ['Jaringan Pasar Luas', 'Branding Produk', 'Logistik Dingin', 'Promosi Digital'],
    },
  ];

  return (
    <div className="bg-background py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section for Services */}
        <motion.section
          className="text-center mb-12"
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <h1 className="text-4xl lg:text-5xl font-bold text-neutral mb-4">
            Layanan <span className="text-primary">Kami</span>
          </h1>
          <p className="text-lg text-neutral-light max-w-3xl mx-auto">
            Anak Duren menawarkan solusi lengkap untuk kebutuhan durian Anda, dari hulu hingga hilir.
          </p>
        </motion.section>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>

        {/* Features/Why Choose Us Section */}
        <motion.section
          className="mt-16 bg-white p-8 rounded-lg shadow-md text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={sectionVariants}
        >
          <h2 className="text-3xl font-bold text-neutral mb-6">Mengapa Memilih Anak Duren?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-secondary text-white rounded-full">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-neutral mb-1">Pengalaman & Keahlian</h3>
                <p className="text-neutral-light text-sm">Tim ahli kami memiliki pengalaman puluhan tahun di industri durian.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-secondary text-white rounded-full">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-neutral mb-1">Inovasi Berkelanjutan</h3>
                <p className="text-neutral-light text-sm">Kami terus berinovasi untuk metode budidaya dan produk durian terbaik.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-secondary text-white rounded-full">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H2v-2a3 3 0 015.356-1.857M17 20v-2c0-.134.01-.265.03-.395zM4.332 14.735A6.001 6.001 0 017 6.002L6 2m3 12V3"></path>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-neutral mb-1">Dukungan Penuh</h3>
                <p className="text-neutral-light text-sm">Kami adalah mitra Anda, memberikan dukungan dari awal hingga panen.</p>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default Services;