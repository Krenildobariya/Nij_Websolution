import React, { useEffect } from "react"; // Import useEffect
import { Link } from "react-router-dom";
import { FaAngleRight } from "react-icons/fa";
import "./WebDevelopment.css";

const WebDevelopment = () => {
  // useEffect hook to scroll to the top of the page on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []); // Empty dependency array ensures this runs only once when the component mounts

  return (
    <div className="web-development-container">
      <section className="web-dev-header">
        <h1>Web Development</h1>
        <nav>
          <Link to="/" className="breadcrumb-link">Home</Link> {/* Changed <a> to <Link> for consistency */}
          <FaAngleRight /> <span className="breadcrumb-link-current">Web Development</span> {/* Changed <a> to <span> for current page */}
        </nav>
      </section>

      <section className="web-dev-intro">
        <img
          src="https://www.nijwebsolution.com/public/front/assets/img/Web Development.png"
          alt="Web Development"
          className="intro-image"
        />
        <div className="intro-content">
          <h1>Web Development</h1>
          <h3>Web Development Services Tailored for Your Success</h3>
          <p>
            At Nij Web Solutions, we don’t just build websites; we craft
            powerful, scalable, and user-centric web solutions designed to grow
            your business. From startups to enterprises, our web development
            services are tailored to meet your unique goals, ensuring
            exceptional performance, seamless user experience, and measurable
            results.<br></br>
            Whether it’s a custom eCommerce platform, a dynamic business
            application, or a responsive website, we bring together cutting-edge
            technology and innovative designs to turn your vision into reality.
          </p>

          <h3>What We Deliver</h3>
          <p>
            Custom Business Applications: Streamline your operations with apps
            designed to enhance productivity and collaboration.<br></br>
            Data-Centric Solutions: Centralized customer data management with
            secure backup systems.<br></br>
            Real-Time Monitoring: Tools for managing client portfolios and
            monitoring activity in real time. E-Commerce Websites: Scalable and
            feature-rich platforms tailored for online success.
          </p>
        </div>
      </section>

      <section className="expertise-section">
        <h2>Our Expertise in Web Development</h2>
        <div className="expertise-grid2">
          <div className="expertise-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/e1.webp"
              alt="PHP"
            />
            <h3>Custom PHP Development</h3>
            <p>
              Transform your ideas into robust and scalable PHP web
              applications. Our team specializes in delivering tailored
              solutions for businesses of all sizes.
            </p>
          </div>
          <div className="expertise-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/e2.webp"
              alt="Laravel"
            />
            <h3>Laravel Development</h3>
            <p>
              Leverage the power of Laravel to build secure, flexible, and
              high-performance web applications. Perfect for businesses that
              need scalable solutions.
            </p>
          </div>
          <div className="expertise-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/e3.webp"
              alt="CodeIgniter"
            />
            <h3>CodeIgniter Development</h3>
            <p>
              We develop full-fledged web applications with the assistance of
              CodeIgniter Services. Our effective and experienced team is very
              competent and specialized in Codeigniter Development.
            </p>
          </div>
          <div className="expertise-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/e4.webp"
              alt="Node.js"
            />
            <h3>Node.js Development</h3>
            <p>
              Take advantage of our expertise in Node.js for fast, reliable, and
              real-time applications that redefine performance standards.
            </p>
          </div>
          <div className="expertise-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/e8.webp"
              alt="Python"
            />
            <h3>Python Web Development</h3>
            <p>
              From dynamic websites to powerful business applications, our
              Python solutions deliver innovation and efficiency at every step.
            </p>
          </div>
          <div className="expertise-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/e5.webp"
              alt="AngularJS"
            />
            <h3>AngularJS Development</h3>
            <p>
              We develop interactive, dynamic web apps using AngularJS, ensuring
              responsive interfaces and seamless functionality.
            </p>
          </div>
          <div className="expertise-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/e6.webp"
              alt="WordPress"
            />
            <h3>WordPress Development</h3>
            <p>
              We create secure, fast-loading WordPress websites that are easy to
              manage, making them perfect for eCommerce and business portfolios.
            </p>
          </div>
          <div className="expertise-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/e7.webp"
              alt="React.js"
            />
            <h3>React.js Development</h3>
            <p>
              Our React.js solutions are designed for businesses that demand
              speed, scalability, and a premium user experience.
            </p>
          </div>
        </div>
      </section>

      <section className="why-choose-us">
        <div className="why-choose-content">
          <div className="why-choose-text">
            <h2>Why Choose Nij Web Solutions?</h2>
            <ul>
              <li>
                Custom solutions: We design web applications that align with
                your business processes and objectives.
              </li>
              <li>
                Performance Driven: We focus on creating fast, secure, and
                scalable applications that deliver results.
              </li>
              <li>
                End-to-End Service: From ideation to deployment, we manage every
                stage of your project.
              </li>
              <li>
                Full-Stack Expertise: Our skilled developers excel in
                technologies like Laravel, Node.js, React.js, and more.
              </li>
              <li>
                End-to-End Service: From ideation to deployment, we manage every
                stage of your project.
              </li>
            </ul>
          </div>
           <div className="why-choose-content-img">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/img-about.png"
              alt="Why Choose Us"
              className="why-choose-image"
            />
            <img
              className="why-choose-image2"
              src="https://www.nijwebsolution.com/public/front/assets/img/img-about2.png"
              alt=""
            />
          </div>
        </div>
      </section>

      <section className="development-process">
        <img className="development-process-img" src="https://www.nijwebsolution.com/public/front/assets/img/bg/services_bg.jpg" alt="" />
        <h2>Form Idea to Execution: Our <br></br>Development Process</h2>
        <div className="process-grid">
          <div className="process-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/a1.webp"
              alt="Strategy"
            />
            <h3>STRATEGY</h3>
            <p>
              We make strategies to do creating a successful app and deliver it
              as soon as possible.
            </p>
          </div>
          <div className="process-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/a1.webp"
              alt="Analysis & Planning"
            />
            <h3>ANALYSIS & PLANNING</h3>
            <p>
              After taking project we do analysis of project find new
              opportunities.
            </p>
          </div>
          <div className="process-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/a3.png"
              alt="UI/UX Design"
            />
            <h3>UI/UX DESIGN</h3>
            <p>
              Our team gives innovative, creative design services for attract
              users to the company.
            </p>
          </div>
          <div className="process-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/a4.png"
              alt="App Development"
            />
            <h3>APP DEVELOPMENT</h3>
            <p>We build the backend and app and done in this process.</p>
          </div>
          <div className="process-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/a5.webp"
              alt="Testing"
            />
            <h3>TESTING</h3>
            <p>
              We perform testing and QA to ensure project quality that meets all
              project requirements.
            </p>
          </div>
          <div className="process-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/a6.webp"
              alt="Launch"
            />
            <h3>LAUNCH</h3>
            <p>Launching on app store and play store.</p>
          </div>
          <div className="process-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/a7.webp"
              alt="Deployment & Support"
            />
            <h3>DEPLOYMENT & SUPPORT</h3>
            <p>Providing support and revision as well.</p>
          </div>
        </div>
      </section>

      <section className="solutions-section">
        <h2>Solutions for Every Need</h2>
        <div className="solutions-grid">
          <div className="solution-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/i1.png"
              alt="Business Applications"
            />
            <p>Business Applications</p>
          </div>
          <div className="solution-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/i2.png"
              alt="Travel Applications"
            />
            <p>Travel Applications</p>
          </div>
          <div className="solution-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/i3.png"
              alt="ERP Applications"
            />
            <p>ERP Applications</p>
          </div>
          <div className="solution-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/i4.png"
              alt="E-commerce Applications"
            />
            <p>E-commerce Applications</p>
          </div>
          <div className="solution-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/i5.png"
              alt="Education Applications"
            />
            <p>Education Applications</p>
          </div>
          <div className="solution-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/i6.png"
              alt="Social Networking Applications"
            />
            <p>Social Networking Applications</p>
          </div>
          <div className="solution-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/i7.png"
              alt="Chat Applications"
            />
            <p>Chat Applications</p>
          </div>
          <div className="solution-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/i8.png"
              alt="Tools & Utilities"
            />
            <p>Tools & Utilities</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WebDevelopment;
