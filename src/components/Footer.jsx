import React from "react";
import { Link } from 'react-router-dom';
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <section className="contact-section">
        <div className="contact-left">
          <h3 className="req">Request A Call Back</h3>
          <p className="par">
            Partner with our experts to turn your ideas into success. Let’s get
            started today!
          </p>npm run development
        </div>
        <div className="contact-form">
          <input
            className="input"
            type="email"
            placeholder="Enter Your Email"
          />
          <button className="sub">SUBMIT</button>
        </div>
      </section>

      <div className="footer-content">
        <div className="footer-section">
          <div className="social-icons">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/logo/logo.png"
              alt="Nij Web Solutions Logo"
              className="footer-logo"
            />
            <p className="nij">
              Nij Web Solutions is committed to delivering innovative, scalable,
              and user-friendly solutions that drive success and growth. Let's
              build the future together.
            </p>
            <a href="https://facebook.com" target="_blank">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://instagram.com" target="_blank">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://linkedin.com" target="_blank">
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>
        <div className="footer-section inf">
          <h3>Information</h3>
          <p>
            <i className="fas fa-phone"></i> +91 96622 02656
          </p>
          <p>
            <i className="fas fa-envelope"></i> hr@nijwebsolution.com
          </p>
          <p>
            Plot No 1, 3rd floor,
            Panchder Row House, Beside Green Plaza, D-mart Road, Mota Varachha,
            Surat, Gujarat 394101
          </p>
        </div>
        <div className="footer-section com">
          <h3>Company</h3>
          <Link to="/about">About Us</Link><br />
          <Link to="/contact">Contact Us</Link><br />
          <Link to="/ourwork">Our Work</Link>
        </div>
        <div className="footer-section it">
          <h3>IT Services</h3>
          <Link to="/mobile-application">Mobile App Development</Link>
          <Link to="/web-development">Web Development</Link>
          <Link to="/ui-ux-design">UI/UX Design</Link>
          <Link to="/erp-solution">ERP Solution</Link>
          <Link to="/digital-marketing">Marketing Services</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          Copyright © Nij Web Solutions | All Right Reserved . Support Terms &
          Conditions Privacy Policy.
        </p>
      </div>
    </footer>
  );
};

export default Footer;