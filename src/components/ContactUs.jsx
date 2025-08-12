import React, { useEffect } from "react"; // Import useEffect
import { Link } from "react-router-dom";
import { FaAngleRight } from "react-icons/fa";
import "./ContactUs.css";

function ContactUs() {
  // useEffect hook to scroll to the top of the page on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []); // Empty dependency array ensures this runs only once when the component mounts

  return (
    <div className="contact-container">
      {/* Breadcrumb Section */}
      <div
        className="breadcrumb-section"
        style={{
          backgroundImage:
            "url('https://www.nijwebsolution.com/public/front/assets/img/bg/breadcrumb_bg.jpg')",
        }}
      >
        <div className="breadcrumb-content">
          <h1>Contact Us</h1>
          <nav>
            <Link to="/" className="breadcrumb-link">
              Home <FaAngleRight />{" "}
            </Link>
            <span>Contact</span>
          </nav>
        </div>
      </div>

      {/* Contact Info Section */}
      <div className="contact-info-section">
        <div className="contact-info">
          <h2>How can we help you?</h2>
          <p>
            Drop us a line! We'll set up a time to chat over the phone or
            in-person to know more about your business needs. All primary
            conferences are free of charge.
          </p>
          <div className="contact-details">
            <h3>Phone</h3>
            <p>
              <span>📞</span> +91 9662202656
            </p>
            <h3>E-mail</h3>
            <p>
              <span>📧</span>{" "}
              <a href="mailto:hr@nijwebsolution.com">hr@nijwebsolution.com</a>
            </p>
            <h3>Address</h3>
            <p>
              <span>📍</span> Plot No. 1, 3rd Floor, Panchdev Row House, D-mart
              Road, Near Green Plaza, Mota Varacha, Surat, Gujarat 394101
            </p>
          </div>
        </div>

        <div className="contact-image">
          <div className="num">
            <h1>+91 9662202656</h1>
          </div>
          <img
            src="https://www.nijwebsolution.com/public/front/assets/img/get-career-counselling.jpg"
            alt="Career Counselling"
          />
          <div className="num1">
            <h2>Business hours</h2>
            <p>9am to 6pm (Monday-Friday)</p>
          </div>
        </div>
      </div>

      {/* Business Hours and Form Section */}
      <div className="form-section">
        <div className="form-container">
          <h2>Share Your Needs For The Best Service!</h2>
          <p>We here to help you 24/7 with experts *</p>
          <form>
            <input className="na" type="name" name="" id="" placeholder="Name" required/>
            <input className="em" type="email" name="" id="" placeholder="Email" required/>
            <input className="ph" type="phone" name="" id="" placeholder="Phone" required/>

            <textarea className="me" placeholder="Message" rows="4"></textarea>
            <div className="checkbox-container">
              <input className="ch" type="checkbox" id="saveInfo" />
              <label className="save" htmlFor="saveInfo">
                Save my name, email, and website in this browser for the next
                time I comment.
              </label>
            </div>
            <button type="submit">SUBMIT</button>
          </form>
        </div>
      </div>

    </div>
  );
}

export default ContactUs;