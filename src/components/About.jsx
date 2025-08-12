import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import "./About.css";

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-container">
      <h1 className="About">About Us</h1>
      <section className="about-content">
        <div className="about-left">
          <img
            className="aboutp1"
            src="https://www.nijwebsolution.com/public/front/assets/img/images/inner_about01.png"
            alt="Team"
          />
          <img
            className="aboutp2"
            src="https://www.nijwebsolution.com/public/front/assets/img/images/inner_about02.png"
            alt=""
          />
          <div className="experience">
            <h1 className="i7">7+</h1>
            <p>Years of Experience</p>
          </div>
        </div>
        <div className="about-right">
          <p className="ab">ABOUT COMPANY</p>
          <h2 className="who">Who We Are?</h2>
          <p>
            At Nij Web Solutions, we are more than just an IT outsourcing company
            - we're your growth partners. Since 2017, we've been helping
            businesses of all sizes turn their ideas into reality with innovative,
            reliable, and user-focused solutions.
          </p>
          <p>
            Our mission is simple: to make technology work for you. From crafting
            responsive websites and building intuitive mobile apps to designing
            seamless user experiences and driving results through digital
            marketing, we bring expertise and creativity to every project.
          </p>
          <p>
            We don’t just deliver projects; we solve problems, add value, and
            create lasting partnerships. Whether you're a startup looking to
            establish your digital presence or an established business aiming to
            scale, we’re here to make it happen.
          </p>
          <p>
            Your goals are our goals, and together, we’ll make your business
            thrive in the digital world.
          </p>
        </div>
      </section>
      <section className="what-we-do">
        <div className="what-left">
          <h2 className="what">What We Do?</h2>
          <p>
            At Nij Web Solutions, we help businesses transform through innovative
            and customized IT solutions. Since 2017, our team of experts has been
            delivering top-notch services that drive growth, enhance user
            experiences, and optimize operations.
          </p>
          <p>
            We specialize in eCommerce development, building online stores that
            are not only easy to use but also secure and scalable. Our web
            application development services focus on creating powerful, custom
            web apps designed to streamline business processes and improve
            efficiency. We craft user-centric UI/UX designs that ensure every
            digital interaction is intuitive and enjoyable.
          </p>
          <p>
            We aim to contribute to the technological field by delivering enhanced
            and compelling products with effective productivity schemes and
            executing business ethics to meet the industry requirements for people
            around the world.
          </p>
          <p>
            Additionally, our digital marketing strategies help businesses grow
            their online presence, attract quality leads, and boost conversions.
            With our IT consulting services, we provide expert guidance to help
            businesses make smarter technology decisions, while our Testing & QA
            ensures that every product is delivered with the highest quality, free
            of bugs, and ready for your customers.
          </p>
          <p>
            We’re here to build lasting partnerships and empower your business
            with the tools and strategies it needs to succeed in the digital
            world.
          </p>
        </div>
        <div className="what-right">
          <img
            src="https://www.nijwebsolution.com/public/front/assets/img/img-cloud.png"
            alt="Planning"
          />
        </div>
      </section>
      <section className="vision-mission">
        <div className="vision box">
          <h3>Our Vision</h3>
          <p>
            Our vision is to empower businesses with innovative and reliable IT
            solutions that drive growth and create lasting impact.
          </p>
        </div>
        <div className="mission box">
          <h3>Our Mission</h3>
          <p>
            Our mission is to deliver exceptional technology services by combining
            creativity, expertise, and customer-centric approaches, ensuring every
            client achieves their digital transformation goals.
          </p>
        </div>
        <div className="goal box">
          <h3>Our Goal</h3>
          <p>
            Our goal is to be the preferred global partner for IT services by
            consistently exceeding client expectations through quality,
            innovation, and trust.
          </p>
        </div>
      </section>
      <section className="core-values">
        <h2>Core Value</h2>
        <div className="values-grid">
          <div className="value-card">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/Discipline.png"
              alt="Discipline"
              className="value-icon"
            />
            <h3>Discipline</h3>
            <p>
              Acting with strong ethics is a priority everyone respects the
              company.
            </p>
          </div>
          <div className="value-card">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/Happiness.png"
              alt="Happiness"
              className="value-icon"
            />
            <h3>Happiness</h3>
            <p>Happiness is a bond that keeps businesses running in many ways.</p>
          </div>
          <div className="value-card">
            <img
              src="https://www.nijwebsolution.com/public/front/assets/img/Innovation.png"
              alt="Innovation"
              className="value-icon"
            />
            <h3>Innovation</h3>
            <p>
              The development of innovative ideas might lead to profitable
              products.
            </p>
          </div>
        </div>
      </section>
      <section className="stats">
        <div className="stat-item">
          <p className="i7">7+</p>
          <p>Years of Experience</p>
        </div>
        <div className="stat-item">
          <p className="i7">100+</p>
          <p>Projects Done</p>
        </div>
        <div className="stat-item">
          <p className="i7">50+</p>
          <p>Happy Clients</p>
        </div>
        <div className="stat-item">
          <p className="i7">15+</p>
          <p>Development Staff</p>
        </div>
      </section>
      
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
    </div>
  );
};

export default About;