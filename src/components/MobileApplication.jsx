import React, { useEffect } from "react"; // Import useEffect
import { Link } from "react-router-dom"; // Import Link for consistent navigation
import { FaAngleRight } from "react-icons/fa";
import "./MobileApplication.css";

const MobileApplication = () => {
  // useEffect hook to scroll to the top of the page on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []); // Empty dependency array ensures this runs only once when the component mounts

  return (
    <div className="mobile-app-container">
      <section className="mobile-app-header">
        <h1>Mobile App Development</h1>
        <nav>
          <Link to="/" className="breadcrumb-link">
            Home
          </Link>{" "}
          {/* Changed <a> to <Link> for consistency */}
          <FaAngleRight />{" "}
          <span className="breadcrumb-link-current">
            Mobile App Development
          </span>{" "}
          {/* Changed <a> to <span> for current page */}
        </nav>
      </section>

      <section className="mobile-app-intro">
        <div className="intro-content">
          <h2>Mobile App Development</h2>
          <p>
            At Nij Web Solutions, we offer custom mobile app development
            services with innovative UI and user-focused mobile solutions.
            Whether you need Android app, iOS app, or a cross-platform solution,
            our team of expert business goals.
          </p>
          <p>
            <strong>What We Deliver:</strong> We create tailored applications
            designed to meet your unique business needs, engage customers, and
            stay ahead in a competitive market.
          </p>
          <p>
            Ready to bring your idea to life? Nij Web Solutions is here to help
            you from concept to value creation. Contact us now to discuss your
            project, get a free consultation!
          </p>
        </div>
        <img
          src="https://www.nijwebsolution.com/public/front/assets/img/App Development.png"
          alt="Mobile App Development"
          className="intro-image"
        />
      </section>

      <section className="services-section">
        <div className="services-grid-ma">
          <div className="service-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/service-android.png"
              alt="Android Development"
            />
            <h3>Android Development</h3>
            <p>
              Build feature-rich and robust Android apps using advanced
              technologies like Java, Kotlin, and C++ for a smooth user
              experience.
            </p>
          </div>
          <div className="service-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/service-ios.webp"
              alt="iOS Development"
            />
            <h3>iOS Development</h3>
            <p>
              Create powerful and visually stunning iOS apps using the latest
              tools and capabilities of the iOS SDK, tailored for Apple users.
            </p>
          </div>
          <div className="service-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/service-flutter.webp"
              alt="Flutter Development"
            />
            <h3>Flutter Development</h3>
            <p>
              By utilizing Flutter, an open-source framework, we develop
              high-performance native Android and iOS apps from a single
              codebase. This approach ensures faster development cycles and
              cost-efficient solutions, tailored to meet your business needs.
            </p>
          </div>
          <div className="service-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/service-react.webp"
              alt="React Development"
            />
            <h3>React Development</h3>
            <p>
              Our React Native solutions offer a smooth, responsive user
              experience with apps that work seamlessly across multiple
              platforms. By combining native functionality with cross-platform
              compatibility, we deliver apps that stand out in the market.
            </p>
          </div>
        </div>
      </section>

      <p>
        Build feature-rich and robust Android apps using advanced technologies
        like Java, Kotlin, and C++ for a smooth user experience.
      </p>

      <section className="why-choose-us">
        <div className="why-choose-content">
          <div className="why-choose-text">
            <h2>Why Choose Us for Mobile App Development?</h2>
            <ul>
              <li>
                Tailored Solutions: We deliver customized apps designed to match
                your business needs, ensuring high performance and scalability.
              </li>
              <li>
                Multi-Device Compatibility: Our apps are optimized for
                smartphones, tablets, smart wearables, and other devices to
                reach a wider audience.
              </li>
              <li>
                Expert Developers: With years of experience, our developers
                specialized in Android, iOS, Flutter, and React Native
                technologies.
              </li>
              <li>
                Cost-Effective Services: Get premium app development services at
                competitive prices without compromising on quality.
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
        <h2>
          Form Idea to Execution: Our <br></br>Development Process
        </h2>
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

export default MobileApplication;
