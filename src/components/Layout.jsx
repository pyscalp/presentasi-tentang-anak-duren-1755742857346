import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

/**
 * Layout component that wraps pages with Navbar and Footer.
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - Page content.
 * @returns {JSX.Element}
 */
const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;