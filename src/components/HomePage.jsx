import React, { useEffect } from "react"; // Import useEffect
import "./HomePage.css";

import { FaArrowRightLong } from "react-icons/fa6";

const HomePage = () => {
  // useEffect hook to scroll to the top of the page on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []); // Empty dependency array ensures this runs only once when the component mounts

  return (
    <div className="homepage">
      {/* Empowering Businesses with Top IT Solution Services Section */}
      <section className="it-services">
        <img
          className="p2"
          src="https://www.nijwebsolution.com/public/front/assets/img/bg/services_bg.jpg"
          alt=""
        />
        <h2 className="emp">
          Empowering Businesses with Top IT Solution Services
        </h2>
        <div className="services-grid">
          <div className="service-box">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/services/services_img02.jpg"
              alt="Web Development"
            />
            <div className="contact">
              <h3>Web Development</h3>
              <p>
                Design and develop websites that don't just look great but
                perform even better. From responsive design to scalable
                eCommerce platforms, we bring your online presence to life.
              </p>
            </div>
          </div>
          <div className="service-box">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/services/Mobile App Development.png"
              alt="Mobile App Development"
            />
            <div className="contact">
              <h3>Mobile App Development</h3>
              <p>
                Transform your ideas into powerful mobile applications. Whether
                it’s Android, iOS, or cross-platform, we create apps that drive
                engagement and deliver seamless experiences.
              </p>
            </div>
          </div>
          <div className="service-box">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/services/services_img03.jpg"
              alt="UI/UX Designing"
            />
            <div className="contact">
              <h3>UI/UX Designing</h3>
              <p>
                Great design is more than just aesthetics—it’s about creating
                meaningful user experiences. Our expert designers craft
                intuitive designs that captivate and convert your audience.
              </p>
            </div>
          </div>
          <div className="service-box">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/services/Marketing Services.png"
              alt="Digital Marketing"
            />
            <div className="contact">
              <h3>Digital Marketing</h3>
              <p>
                To succeed in today’s competitive online market, a solid digital
                marketing strategy is key. At NI Web Solutions, we take a
                data-driven approach to marketing, tailoring each campaign to
                specific goals and target audience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="who-we-are">
        <div className="who-content">
          <div className="who-text">
            <p>ABOUT COMPANY</p>
            <h2>Who We Are?</h2>
            <p>
              At Nij Web Solutions, we are more than just an IT outsourcing
              company—we're your growth partners. Since 2017, we've been helping
              businesses of all sizes turn their ideas into reality with
              innovative, reliable, and user-focused solutions.
            </p>
            <p>
              Our mission is simple: to make technology work for you. From
              crafting responsive websites and building intuitive mobile apps to
              designing seamless user experiences and driving results through
              digital marketing, we bring expertise and creativity to every
              project.
            </p>
            <p>
              We don’t just deliver projects; we solve problems, add value, and
              create lasting partnerships. Whether you're a startup looking to
              establish your digital presence or an established business aiming
              to scale, we’re here to make it happen.
            </p>
            <p>
              Your goals are our goals, and together, we’ll make your business
              thrive in the digital world.
            </p>
            <a href="#" className="about-btn">
              ABOUT US <FaArrowRightLong />
            </a>
          </div>
          <div className="who-content-img">
            <img
              className="p3"
              src="https://www.nijwebsolution.com/public/front/assets/img/images/inner04_about_img.png"
              alt="Office"
            />
          </div>
        </div>
      </section>

      <img
        className="p4"
        src="https://www.nijwebsolution.com/public/front/assets/img/logC.png"
        alt=""
      />

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="heading">
          <p>Testimonials</p>
          <h2> Why Businesses Trust Us </h2>
        </div>

        <div className="testimonial-content">
          <div className="testimonial-text">
            <h1 className="trusted">Trusted, Happy & Satisfied Businesses</h1>
            <p className="when">
              When you work with HR Solutions, get the best. We provide
              adaptable solutions that allow you to be a part of the entire
              process.
            </p>
            <img
              className="p6"
              src="https://www.nijwebsolution.com/public/front/assets/img/images/consulting_shape.png"
              alt=""
            />
          </div>

          <img
            className="p5"
            src="https://www.nijwebsolution.com/public/front/assets/img/images/consulting_img.png"
            alt="Consulting"
          />
        </div>


        
        <div className="testimonial-main-contact">
          <div className="testimonial-review">
            <div className="testimonial-review-imgs">
              <img
                className="a1 an"
                src="https://www.nijwebsolution.com/public/front/assets/img/images/testimonial_shape01.png"
                alt=""
              />
              <img
                className="a2 an"
                src="https://www.nijwebsolution.com/public/front/assets/img/images/testimonial_shape02.png"
                alt=""
              />
              <img
                className="a3 an"
                src="https://www.nijwebsolution.com/public/front/assets/img/images/testimonial_shape03.png"
                alt=""
              />
              <img
                className="a4 an"
                src="https://www.nijwebsolution.com/public/front/assets/img/images/testimonial_shape04.png"
                alt=""
              />
              <img
                src="https://www.nijwebsolution.com/public/front/assets/img/images/testimonial_img.png"
                alt="Reviewer"
                className="reviewer-img"
              />
            </div>
            <div className="review-text">
              <h3 className="priya">Priya Sharma</h3>
              <p className="marke">Marketing Director, FashionVista</p>
              <h3 className="stars"></h3>
              <p className="we">
                "We've been working with NI Web Solutions on our Digital
                Marketing Strategy for over a Year. And the Results speak for
                themselves. Their Targeted Campaigns Have Significantly
                Increased Our Web Traffic And Boosted Our Conversions. The
                Team's Expertise in SEO And Social Media Marketing Has Made A
                Huge Difference To Our Business."
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
