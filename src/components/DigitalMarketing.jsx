import React, { useEffect } from "react"; // Import useEffect
import { Link } from "react-router-dom"; // Import Link for consistent navigation
import { FaAngleRight } from "react-icons/fa";
import "./DigitalMarketing.css";

const DigitalMarketing = () => {
  // useEffect hook to scroll to the top of the page on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []); // Empty dependency array ensures this runs only once when the component mounts

  return (
    <div className="digital-marketing-container">
      <section className="digital-marketing-header">
        <h1>Digital Marketing</h1>
        <nav>
          <Link to="/" className="breadcrumb-link">
            Home
          </Link>{" "}
          {/* Changed <a> to <Link> for consistency */}
          <FaAngleRight />{" "}
          <span className="breadcrumb-link-current">
            Digital Marketing
          </span>{" "}
          {/* Changed <a> to <span> for current page */}
        </nav>
      </section>

      <section className="digital-marketing-intro">
        <img
          src="https://www.nijwebsolution.com/public/front/assets/img/Digital Marketing.png"
          alt="Digital Marketing"
          className="intro-image"
        />
        <div className="intro-content">
          <h2>Digital Marketing</h2>
          <h3>
            Supercharge Your Business Growth with Our Expert Digital Marketing
            Solutions
          </h3>
          <p>
            At Nij Web Solutions, we understand the power of online presence.
            Our comprehensive digital marketing services are designed to fuel
            your business growth, build a strong online reputation, and maximize
            customer reach. Whether you need to drive traffic, boost
            conversions, or optimize your marketing strategies, we have the
            expertise to deliver impactful solutions that help your business
            succeed in the digital world.
            <br></br>
            With a results-driven approach, we integrate the best practices of
            SEO, PPC, content marketing, and social media to create campaigns
            that resonate with your target audience. We aim for sustained
            business growth, increased engagement, and higher conversion rates
            with every campaign.
          </p>
          <h3>Let’s Grow Your Business Together</h3>
          <p>
            Ready to accelerate your business growth? Contact us today to
            discuss how our digital marketing strategies can drive more traffic,
            increase conversions, and boost your online presence. Let’s work
            together to bring your business to the forefront of the digital
            world.
          </p>
        </div>
      </section>

      <section className="services-section-dig">
        <h2>Our Digital Marketing Services</h2>
        <div className="services-grid">
          <div className="service-item">
            <h3>Conversion Rate Optimization (CRO)</h3>
            <p>
              If your website is receiving traffic but not converting visitors
              into customers, it’s time to optimize. We specialize in conversion
              rate optimization by refining your website’s user experience,
              streamlining the customer journey, and crafting targeted landing
              pages. With our CRO strategies, we help turn your clicks into
              customers, improving your ROI.
            </p>
          </div>
          <div className="service-item">
            <h3>SEO (Search Engine Optimization)</h3>
            <p>
              Organic search is one of the most powerful ways to expand your
              business online. Our expert SEO services will help you dominate
              search engine results, from technical SEO and on-page optimization
              to link-building strategies and content marketing. We focus on
              increasing your search visibility, driving high-quality traffic,
              and improving rankings, helping you stay ahead of competitors.
            </p>
          </div>
          <div className="service-item">
            <h3>PPC (Pay-Per-Click) Campaigns</h3>
            <p>
              EffeEffective paid advertising requires smart planning and
              continuous optimization. Our PPC management services ensure that
              your budget is spent wisely to get the best results. We focus on
              maximizing your ROI by targeting high-converting keywords,
              optimizing your bids, and refining ad copy. Our goal is to
              generate a minimum of 4x return on investment for every penny you
              spend.
            </p>
          </div>
          <div className="service-item">
            <h3>Content Marketing</h3>
            <p>
              Great content is the backbone of any successful online marketing
              strategy. Our content marketing services focus on creating
              high-quality, engaging content that attracts the right audience
              and encourages conversions. From blog posts to video content, we
              help you tell your story and drive meaningful engagement, ensuring
              that your brand remains relevant and top-of-mind.
            </p>
          </div>
          <div className="service-item">
            <h3>Social Media Optimization (SMO)</h3>
            <p>
              Connect with your audience in a more personal way. Our SMO
              services help your business engage with customers across popular
              social platforms like Facebook, Instagram, LinkedIn, and Twitter.
              We craft tailored social strategies, schedule regular posts, and
              engage with your community to build brand loyalty, expand reach,
              and drive traffic to your website.
            </p>
          </div>
          <div className="service-item">
            <h3>The Outsourced CMO (Chief Marketing Officer)</h3>
            <p>
              Not ready to hire a full-time CMO? We’ve got you covered. With our
              Outsourced CMO service, we step in as your marketing leadership
              team. We handle the strategic direction, execution, and monitoring
              of your marketing campaigns, ensuring alignment with your business
              goals and delivering measurable results. Our expert guidance helps
              steer your digital marketing efforts, ensuring optimal growth and
              consistent performance.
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
              Proven Success: We have worked with hundreds of businesses and
              helped them achieve measurable milestones. With a 100% project
              delivery success rate, our team is committed to delivering results
              that meet your business needs.{" "}
            </li>
            <li>
              Holistic Approach: From SEO and PPC to content creation and social
              media optimization, we provide end-to-end digital marketing
              solutions, ensuring every aspect of your online presence is
              covered.{" "}
            </li>
            <li>
              Cost-Effective: We deliver high-impact services at competitive
              prices, helping businesses of all sizes succeed in the competitive
              digital marketplace.{" "}
            </li>
            <li>
              Customer-Centric: Your goals are at the heart of what we do. We
              customize every strategy to meet your unique needs and ensure the
              best outcomes.{" "}
            </li>
            <li>
              Experienced Team: With years of expertise and a deep understanding
              of digital marketing, our team stays ahead of industry trends to
              help your business achieve sustained growth.{" "}
            </li>
          </ul>
          <img
            src="https://www.nijwebsolution.com/public/front/assets/img/services/Digital_Marketing.png"
            alt="Why Choose Us"
            className="why-choose-image"
          />
        </div>
      </section>

      <section className="strategy-section">
        <h2>Our Marketing Strategy to Grow Business.</h2>
        <div className="strategy-grid">
          <div className="strategy-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/a1.webp"
              alt="Discovery & Research"
            />
            <h3>Discovery & Research</h3>
            <p>
              We begin by understanding your business, target audience,
              competitors, and industry landscape.
            </p>
          </div>
          <div className="strategy-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/a2.png"
              alt="Strategy Development"
            />
            <h3>Strategy Development</h3>
            <p>
              Based on our research, we craft a strategy that aligns with your
              objectives.
            </p>
          </div>
          <div className="strategy-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/a3.png"
              alt="Content Creation"
            />
            <h3>Content Creation</h3>
            <p>
              Create targeted marketing campaigns to engage your audience or
              customer.
            </p>
          </div>
          <div className="strategy-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/Campaign Execution.png"
              alt="Campaign Execution"
            />
            <h3>Campaign Execution</h3>
            <p>We launch your marketing campaigns per your requirements.</p>
          </div>
          <div className="strategy-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/a5.webp"
              alt="Monitoring & Optimization"
            />
            <h3>Monitoring & Optimization</h3>
            <p>Once the campaign is live, we optimize performance.</p>
          </div>
          <div className="strategy-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/Reporting & Feedback.png"
              alt="Reporting & Feedback"
            />
            <h3>Reporting & Feedback</h3>
            <p>Transparent key performance indicators (KPIs).</p>
          </div>
          <div className="strategy-item">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/a7.webp"
              alt="Scaling for Growth"
            />
            <h3>Scaling for Growth</h3>
            <p>
              After identifying what strategies work, we scale campaigns for
              larger reach.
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

export default DigitalMarketing;
