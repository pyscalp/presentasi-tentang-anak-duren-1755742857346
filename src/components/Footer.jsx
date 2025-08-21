import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Link as LinkIcon } from 'lucide-react'; // Renamed Link to LinkIcon to avoid conflict

/**
 * Footer component with navigation links and social media.
 * @returns {JSX.Element}
 */
const Footer = () => {
  return (
    <footer className="bg-background-dark text-white py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div className="col-span-1 md:col-span-1">
          <h3 className="text-2xl font-bold text-primary mb-4">Anak Duren</h3>
          <p className="text-neutral-light text-sm">
            Membawa masa depan durian ke tangan Anda. Dari bibit unggul hingga produk inovatif, kami adalah mitra terpercaya Anda dalam dunia durian.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Tautan Cepat</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="text-neutral-light hover:text-primary transition-colors">Beranda</Link></li>
            <li><Link to="/about" className="text-neutral-light hover:text-primary transition-colors">Tentang Kami</Link></li>
            <li><Link to="/services" className="text-neutral-light hover:text-primary transition-colors">Layanan</Link></li>
            <li><Link to="/gallery" className="text-neutral-light hover:text-primary transition-colors">Galeri</Link></li>
            <li><Link to="/contact" className="text-neutral-light hover:text-primary transition-colors">Kontak</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Hubungi Kami</h4>
          <ul className="space-y-2 text-neutral-light">
            <li className="flex items-center gap-2">
              <Mail size={18} className="text-primary" />
              <span>info@anakduren.com</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={18} className="text-primary" />
              <span>+62 812 3456 7890</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={18} className="text-primary mt-1" />
              <span>Jl. Kebun Durian No. 123, Kota Durian, Indonesia</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Ikuti Kami</h4>
          <div className="flex space-x-4">
            <a href="#" className="text-neutral-light hover:text-primary transition-colors" aria-label="Facebook">
              <LinkIcon size={24} /> {/* Using generic Link icon for social media */}
            </a>
            <a href="#" className="text-neutral-light hover:text-primary transition-colors" aria-label="Twitter">
              <LinkIcon size={24} />
            </a>
            <a href="#" className="text-neutral-light hover:text-primary transition-colors" aria-label="Instagram">
              <LinkIcon size={24} />
            </a>
            <a href="#" className="text-neutral-light hover:text-primary transition-colors" aria-label="LinkedIn">
              <LinkIcon size={24} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-neutral-light">
        &copy; {new Date().getFullYear()} Anak Duren. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;