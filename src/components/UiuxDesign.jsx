import React, { useEffect } from "react"; // Import useEffect
import { Link } from "react-router-dom"; // Import Link for consistent navigation
import { FaAngleRight } from "react-icons/fa";
import "./UiuxDesign.css";

const UIUXDesign = () => {
  // useEffect hook to scroll to the top of the page on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []); // Empty dependency array ensures this runs only once when the component mounts

  return (
    <div className="ui-ux-container">
      <section className="ui-ux-header">
        <h1>UI/UX Design</h1>
        <nav>
          <Link to="/" className="breadcrumb-link">Home</Link> {/* Changed <a> to <Link> for consistency */}
          <FaAngleRight /> <span className="breadcrumb-link-current">UI/UX Design</span> {/* Changed <a> to <span> for current page */}
        </nav>
      </section>

      <section className="ui-ux-intro">
        <img
          src="https://www.nijwebsolution.com/public/front/assets/img/UX Design.png"
          alt="UI/UX Design"
          className="intro-image"
        />
        <div className="intro-content">
          <h2>UI/UX Design</h2>
          <h3>Crafting Exceptional UI/UX Designs That Deliver Results</h3>
          <p>
            At Nij Web Solutions, we understand that exceptional design goes
            beyond aesthetics—it’s about creating intuitive and delightful
            experiences that connect with your audience. Our UI/UX design
            services place users at the heart of every solution, ensuring that
            every interaction feels seamless and impactful.<br></br>
            Whether you’re a startup or an established brand, our team of
            experts will help you design interfaces that are visually appealing,
            functional, and optimized to meet your business goals. With nearly a
            decade of experience, we’ve partnered with businesses across
            industries to deliver designs that enhance engagement, increase
            conversions, and build brand loyalty.
          </p>
          <h3> Why UI/UX Design Matters</h3>
          <p>
            User-Centric Approach: We design with your audience in mind,
            ensuring an intuitive and seamless digital experience.<br></br>
            Boost Engagement: Attractive and functional interfaces keep users
            coming back.<br></br>
            Drive Conversions: A well-thought-out design turns visitors into
            customers.<br></br>
            Elevate Brand Identity: Our designs reflect your brand’s values and
            personality.
          </p>
        </div>
      </section>

      <section className="expertise-section">
        <h2>Our Expertise in UI/UX Design</h2>
        <div className="expertise-grid">
          <div className="expertise-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/u1.webp"
              alt="Photoshop"
            />
            <h3>Photoshop</h3>
            <p>
              Our talented artists use Photoshop to create original and
              captivating UI/UX layouts tailored to your brand’s identity.
            </p>
          </div>
          <div className="expertise-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/u2.webp"
              alt="Illustrator"
            />
            <h3>Illustrator</h3>
            <p>
              We craft memorable illustrations and design elements that set your
              business apart from the competition.{" "}
            </p>
          </div>
          <div className="expertise-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/u3.webp"
              alt="Adobe XD"
            />
            <h3>Adobe XD</h3>
            <p>
              Using Adobe XD, we deliver cutting-edge UI/UX solutions that align
              with the latest design trends and user expectations.
            </p>
          </div>
          <div className="expertise-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/u4.webp"
              alt="Sketch"
            />
            <h3>Sketch</h3>
            <p>
              Our experts utilize Sketch to create stunning, goal-oriented
              designs.
            </p>
          </div>
          <div className="expertise-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/u5.webp"
              alt="Figma"
            />
            <h3>Figma</h3>
            <p>
              Figma allows us to streamline collaboration with design that
              aligned with your business objectives.
            </p>
          </div>
          <div className="expertise-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/u6.webp"
              alt="After Effects"
            />
            <h3>After Effects</h3>
            <p>
              Add a dynamic touch of motion graphics and special effects that
              presentations and digital content.
            </p>
          </div>
        </div>
      </section>

      <section className="why-choose-us">
        <div className="why-choose-content">
          <div className="why-choose-text">
            <h2>Why Choose Nij Web Solutions for UI/UX Design?</h2>
            <ul>
              <li>
                Proven Track Record: Since 2017, we’ve delivered 100% success
                across hundreds of projects, earning the trust of businesses
                worldwide.
              </li>
              <li>
                User-Centric Solutions: Our designs are focused on enhancing
                user experience and achieving your business goals.
              </li>
              <li>
                End-to-End Services: From prototypes to final designs, we
                provide a comprehensive range of UI/UX solutions under one roof.
              </li>
              <li>
                Customer Satisfaction: We prioritize your needs, timelines, and
                budget, ensuring a partnership built on trust and quality.
              </li>
              <li>
                Customer Satisfaction: We prioritize your needs, timelines, and
                budget, ensuring a partnership built on trust and quality.
              </li>
              <li>
                Elevate Your Brand with Outstanding UI/UX Designs: At Nij Web
                Solutions, we don’t just design interfaces; we create
                experiences that inspire. Let us help you turn your vision into
                reality with designs that resonate with your audience and
                deliver results.
              </li>
            </ul>
          </div>
          <img
            src="https://www.nijwebsolution.com/public/front/assets/img/services/UX_Design.png"
            alt="Why Choose Us"
            className="why-choose-image"
          />
        </div>
      </section>

      <section className="offer-section">
        <h2>What We Offer for UI/UX Design</h2>
        <div className="offer-grid">
          <div className="offer-item">
            <h3>Prototype Design</h3>
            <p>
              Transforming ideas with prototypes bringing interactive models to
              map out user element.
            </p>
          </div>
          <div className="offer-item">
            <h3>Graphic Design</h3>
            <p>
              Combining aesthetic with functional designs and lasting impression
              on users.
            </p>
          </div>
          <div className="offer-item">
            <h3>Frontend Design</h3>
            <p>
              From concept to completion, we craft visually appealing only
              designs.
            </p>
          </div>
          <div className="offer-item">
            <h3>Responsive Web Design</h3>
            <p>
              We design interfaces that work across all devices ensuring a
              consistent experience.
            </p>
          </div>
          <div className="offer-item">
            <h3>Mobile App Design</h3>
            <p>
              Our designers specialize in creating mobile apps that are
              functional as well.
            </p>
          </div>
          <div className="offer-item">
            <h3>Wireframe Design</h3>
            <p>
              Creating blueprints that outline the user interface and ensure
              usability.
            </p>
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

export default UIUXDesign;
