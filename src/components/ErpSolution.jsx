import React, { useEffect } from "react"; // Import useEffect
import { Link } from "react-router-dom"; // Import Link for consistent navigation
import { FaAngleRight } from "react-icons/fa";
import "./ErpSolution.css";

const ErpSolution = () => {
  // useEffect hook to scroll to the top of the page on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []); // Empty dependency array ensures this runs only once when the component mounts

  return (
    <div className="erp-container">
      <section className="erp-header">
        <h1>ERP Solution</h1>
        <nav>
          <Link to="/" className="breadcrumb-link">Home</Link> {/* Changed <a> to <Link> for consistency */}
          <FaAngleRight /> <span className="breadcrumb-link-current">ERP Solution</span> {/* Changed <a> to <span> for current page */}
        </nav>
      </section>

      <section className="erp-intro">
        <div className="intro-content">
          <h2>ERP Solution</h2>
          <h3>Streamline Your Business with Our ERP Solutions</h3>
          <p>
            At Nij Web Solutions, we specialize in delivering reliable,
            efficient, and scalable ERP solutions tailored to meet the unique
            needs of your business. Our expertise lies in automating business
            processes, integrating data across departments, and enhancing
            overall productivity. With years of experience, we empower
            businesses to operate systematically, saving time and resources
            while ensuring seamless operations.
            <br></br>
            Our team of skilled developers is dedicated to crafting ERP systems
            with intuitive features, a user-friendly interface, and robust
            functionality. Whether you're looking to connect remote locations,
            optimize workflows, or improve customer satisfaction, our ERP
            solutions are designed to help your business thrive.
          </p>
          <h3>Unlock Your Business’s True Potential</h3>
          <p>
            With Nij Web Solutions ERP solutions, you gain the tools to operate
            smarter, faster, and more efficiently. From improving internal
            workflows to enhancing customer experience, our solutions are built
            to help you stay ahead in the competitive market.
            <br></br>
            📞 Contact us today to discuss your ERP needs and take the first
            step toward transforming your business!
          </p>
          <p>
            Stay ahead in the competitive market. Contact us today to discuss
            your ERP needs and take the first step toward transforming your
            business!
          </p>
        </div>
        <img
          src="https://www.nijwebsolution.com/public/front/assets/img/ERP Solution.png"
          alt="ERP Solution"
          className="intro-image"
        />
      </section>

      <section className="offer-section">
        <h2>What Our ERP Solutions Offer?</h2>
        <div className="offer-grid">
          <div className="offer-item">
            
            <h3>Connect Remote Locations</h3>
            <p>
              If your business operates across multiple locations, our ERP software ensures seamless integration and synchronization between stores or offices, enabling smooth operations and efficient communication.
            </p>
          </div>
          <div className="offer-item">
            
            <h3>Automate Business Processes</h3>
            <p>
              Simplify and streamline repetitive tasks with our ERP solutions. Automating business processes not only increases efficiency but also reduces the scope for errors, enabling your team to focus on strategic goals.
            </p>
          </div>
          <div className="offer-item">
            
            <h3>Improved User Experience</h3>
            <p>
              Provide better customer service with an ERP system that automates tasks, improves accessibility, and delivers a more seamless user experience for your team and clients alike.
            </p>
          </div>
          <div className="offer-item">
            
            <h3>Boost Website Traffic</h3>
            <p>
              ERP systems compile critical business data that can be leveraged to optimize marketing strategies, driving more targeted traffic to your website and increasing engagement.
            </p>
          </div>
          <div className="offer-item">
            
            <h3>Generate Leads</h3>
            <p>
              Enhance your marketing efforts with data-driven insights provided by your ERP system. Use analytics to fine-tune campaigns, attract quality leads, and boost conversion rates effectively.
            </p>
          </div>
        </div>
      </section>

      <section className="why-choose-us">
        <h2>
          Why Choose Nij Web Solutions<br></br> for ERP Solutions?
        </h2>
        <div className="why-choose-content">
          <ul>
            <li>
              Proven Expertise: Since 2017, we've delivered 100% success across
              hundreds of ERP projects, building trust and long-term
              relationships with our clients.{" "}
            </li>
            <li>
              Tailored Solutions: We design ERP systems to align with your
              unique business needs, ensuring maximum efficiency and ROI.{" "}
            </li>
            <li>
              Cost-Effective Services: Get exceptional ERP solutions at
              competitive prices, tailored for businesses of all sizes.{" "}
            </li>
            <li>
              Seamless Integration: Our ERP systems integrate seamlessly with
              your existing processes, minimizing disruptions and ensuring a
              smooth transition.{" "}
            </li>
            <li>
              Customer Satisfaction: We prioritize your goals, timelines, and 
              budget, ensuring every project exceeds expectations.{" "}
            </li>
          </ul>
          <img
            src="https://www.nijwebsolution.com/public/front/assets/img/services/ERP_Solution.png"
            alt="Why Choose Us"
            className="why-choose-image"
          />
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

      {/* <section className="impact-section">
        <h2>Projects That Make an Impact</h2>
        <div className="impact-projects">
          <div className="project-item">The Meadow Wellness</div>
          <div className="project-item">The Meadow Wellness is the best ayurvedic, yoga, and health prevention center.</div>
        </div>
      </section>

      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-grid">
          <div className="faq-item">How long will it take to complete the project?</div>
          <div className="faq-item">Should we be familiar with the technical details to work with you?</div>
          <div className="faq-item">Do you provide product support services after the app development is complete?</div>
          <div className="faq-item">Will you sign an NDA?</div>
          <div className="faq-item">How long do I have to wait before the work on my project starts?</div>
          <div className="faq-item">Can you make changes to a product which other developers have already started?</div>
        </div>
      </section> */}
    </div>
  );
};

export default ErpSolution;
