import { Link } from "react-router-dom";
import BannerSection from "./components/BannerSection";
import HomePage from "./components/HomePage";
import Footer from "./components/Footer";
import About from "./components/About";
import OurWork from "./components/OurWork";
import ContactUs from "./components/ContactUs";
import WebDevelopment from "./components/WebDevelopment";
import MobileApplication from "./components/MobileApplication";
import UIUXDesign from "./components/UiuxDesign";
import ErpSolution from "./components/ErpSolution";
import DigitalMarketing from "./components/DigitalMarketing";
import {
  FaChevronDown,
  FaChevronUp,
  FaTimes,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { BsGrid3X3Gap } from "react-icons/bs";
import { Routes, Route } from "react-router-dom";
import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [showScrollToTop, setShowScrollToTop] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);
  const navRef = useRef(null); // Ref for navigation
  const servicesRef = useRef(null); // Ref for Services menu item

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleSubMenu = () => {
    setIsSubMenuOpen((prev) => !prev); // Toggle sub-menu state
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Handle click outside to close sub-menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        servicesRef.current &&
        !servicesRef.current.contains(event.target) &&
        isSubMenuOpen
      ) {
        setIsSubMenuOpen(false);
      }
      if (
        navRef.current &&
        !navRef.current.contains(event.target) &&
        isMenuOpen
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isSubMenuOpen, isMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.pageYOffset > 300) {
        setShowScrollToTop(true);
      } else {
        setShowScrollToTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="main">
      <header>
        <nav className="navigation" ref={navRef}>
          <div className="logodiv">
            <Link to="/">
              <img
                className="logo"
                src="https://www.nijwebsolution.com/public/front/assets/img/logo/logo.png"
                alt="Nij Web Solutions Logo"
              />
            </Link>
          </div>

          <button className="menu-toggle" onClick={toggleMenu}>
            <BsGrid3X3Gap />
          </button>

          <ul className={`nav-links ${isMenuOpen ? "active" : ""}`}>
            <li className="mobile-menu-header">
              <div className="mobile-logodiv">
                <img
                  className="logo"
                  src="https://www.nijwebsolution.com/public/front/assets/img/logo/logo.png"
                  alt="Nij Web Solutions Logo"
                />
              </div>
              <button onClick={toggleMenu} className="close-btn">
                <FaTimes />
              </button>
            </li>

            <li>
              <Link
                to="/"
                className="active-navbar"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="active-navbar"
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </Link>
            </li>
            <li
              className={`menu-item-has-children ${
                isSubMenuOpen ? "active" : ""
              }`}
              ref={servicesRef}
            >
              <a
                href="#services"
                className="active-navbar"
                onClick={(e) => {
                  e.preventDefault();
                  toggleSubMenu();
                }}
              >
                Services <FaChevronDown />
              </a>
              <ul className="sub-menu">
                <li>
                  <Link
                    to="/web-development"
                    className="active-navbar"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsSubMenuOpen(false);
                    }}
                  >
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link
                    to="/mobile-application"
                    className="active-navbar"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsSubMenuOpen(false);
                    }}
                  >
                    Mobile App Development
                  </Link>
                </li>
                <li>
                  <Link
                    to="/ui-ux-design"
                    className="active-navbar"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsSubMenuOpen(false);
                    }}
                  >
                    UI/UX Design
                  </Link>
                </li>
                <li>
                  <Link
                    to="/erp-solution"
                    className="active-navbar"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsSubMenuOpen(false);
                    }}
                  >
                    ERP Solution
                  </Link>
                </li>
                <li>
                  <Link
                    to="/digital-marketing"
                    className="active-navbar"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsSubMenuOpen(false);
                    }}
                  >
                    Digital Marketing
                  </Link>
                </li>
              </ul>
            </li>
            <li>
              <Link
                to="/ourwork"
                className="active-navbar"
                onClick={() => setIsMenuOpen(false)}
              >
                Our Work
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="active-navbar"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact Us
              </Link>
            </li>
          </ul>

          <div className="desktop-enquiry">
            <button className="quick-enquiry-btn">
              Quick Enquiry
              <img
                className="rocket"
                src="https://www.nijwebsolution.com/public/front/assets/img/rocket-icon.png"
                alt="Rocket Icon"
              />
              <img
                className="p1"
                src="https://www.nijwebsolution.com/public/front/assets/img/cloud-patteren.png"
                alt="Cloud Pattern"
              />
            </button>
          </div>
        </nav>
      </header>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <BannerSection />
              <HomePage />
            </>
          }
        />
        <Route path="/about" element={<About />} />
        <Route path="/ourwork" element={<OurWork />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/web-development" element={<WebDevelopment />} />
        <Route path="/mobile-application" element={<MobileApplication />} />
        <Route path="/ui-ux-design" element={<UIUXDesign />} />
        <Route path="/erp-solution" element={<ErpSolution />} />
        <Route path="/digital-marketing" element={<DigitalMarketing />} />
      </Routes>
      <Footer />

      {showScrollToTop && (
        <div className="scroll-to-top" onClick={scrollToTop}>
          <FaChevronUp />
        </div>
      )}
    </div>
  );
}

export default App;