import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, Home, Info, Package, Image, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button'; // Assuming Button component exists

/**
 * Navbar component with responsive mobile menu.
 * @returns {JSX.Element}
 */
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const navLinks = [
    { name: 'Beranda', path: '/', icon: Home },
    { name: 'Tentang Kami', path: '/about', icon: Info },
    { name: 'Layanan', path: '/services', icon: Package },
    { name: 'Galeri', path: '/gallery', icon: Image },
    { name: 'Kontak', path: '/contact', icon: Mail },
  ];

  const menuVariants = {
    hidden: { opacity: 0, x: '100%' },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3, ease: 'easeOut' } },
    exit: { opacity: 0, x: '100%', transition: { duration: 0.3, ease: 'easeIn' } },
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-primary">
          Anak Duren
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `nav-link text-neutral hover:text-primary transition-colors ${isActive ? 'active' : ''}`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <Link to="/contact">
            <Button variant="primary">Hubungi Kami</Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="text-neutral focus:outline-none focus:ring-2 focus:ring-primary">
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-white z-30 flex flex-col items-center justify-center space-y-8 md:hidden"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={toggleMenu}
                className={({ isActive }) =>
                  `nav-link text-2xl font-semibold text-neutral hover:text-primary transition-colors flex items-center gap-3 ${isActive ? 'active' : ''}`
                }
              >
                <link.icon size={28} />
                {link.name}
              </NavLink>
            ))}
            <Link to="/contact" onClick={toggleMenu}>
              <Button variant="primary" className="text-xl px-8 py-4">Hubungi Kami</Button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;