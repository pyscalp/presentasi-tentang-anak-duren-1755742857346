import React from 'react';
import { motion } from 'framer-motion';
import ContactForm from '../components/ContactForm';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

/**
 * Contact Us page component.
 * @returns {JSX.Element}
 */
const Contact = () => {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="bg-background py-16">
      <div className="container mx-auto px-4">
        {/* Hero Section for Contact */}
        <motion.section
          className="text-center mb-12"
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
        >
          <h1 className="text-4xl lg:text-5xl font-bold text-neutral mb-4">
            Hubungi <span className="text-primary">Kami</span>
          </h1>
          <p className="text-lg text-neutral-light max-w-3xl mx-auto">
            Kami siap membantu Anda. Jangan ragu untuk menghubungi kami melalui formulir di bawah atau informasi kontak kami.
          </p>
        </motion.section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
          >
            <ContactForm />
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionVariants}
            className="space-y-8"
          >
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold text-neutral mb-4">Informasi Kontak</h3>
              <ul className="space-y-4 text-neutral-light">
                <li className="flex items-center gap-4">
                  <Mail size={24} className="text-primary" />
                  <div>
                    <p className="font-semibold text-neutral">Email Kami</p>
                    <p>info@anakduren.com</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <Phone size={24} className="text-primary" />
                  <div>
                    <p className="font-semibold text-neutral">Telepon Kami</p>
                    <p>+62 812 3456 7890</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin size={24} className="text-primary mt-1" />
                  <div>
                    <p className="font-semibold text-neutral">Alamat Kami</p>
                    <p>Jl. Kebun Durian No. 123, Kota Durian, Indonesia</p>
                  </div>
                </li>
                <li className="flex items-center gap-4">
                  <Clock size={24} className="text-primary" />
                  <div>
                    <p className="font-semibold text-neutral">Jam Operasional</p>
                    <p>Senin - Jumat: 09:00 - 17:00 WIB</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold text-neutral mb-4">Lokasi Kami</h3>
              <div className="w-full h-64 bg-gray-200 rounded-md overflow-hidden flex items-center justify-center text-neutral-light">
                {/* Placeholder for map */}
                <p>Peta akan ditampilkan di sini</p>
                {/* Example of embedding a map (requires API key and proper setup, not included for build safety) */}
                {/* <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.388836592231!2d106.82715391476999!3d-6.212888995499999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e9a1b0a0b1%3A0x1234567890abcdef!2sYour+Location!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe> */}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;