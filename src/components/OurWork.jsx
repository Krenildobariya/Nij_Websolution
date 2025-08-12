import React, { useEffect } from "react"; // Import useEffect
import "./OurWork.css";

const OurWork = () => {
  // useEffect hook to scroll to the top of the page on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []); // Empty dependency array ensures this runs only once when the component mounts

  return (
    <div className="services-container">
      <div className="services-grid1">
        <div className="service-card">
          <img
            src="https://www.nijwebsolution.com/public/front/assets/img/App Development.png"
            alt="App Development"
          />
          <div className="contact">
            <h2>Mobile Application Development</h2>
            <p>Android Development</p>
            <p>IOS Development</p>
            <p>Flutter Development</p>
            <p>React Native Development</p>
          </div>
        </div>
        <div className="service-card">
          <img
            src="https://www.nijwebsolution.com/public/front/assets/img/webd.jpg"
            alt="Web Development"
          />
          <div className="contact">
            <h2>Web Development</h2>
            <p>React Js</p>
            <p>Python</p>
            <p>Angular js</p>
            <p>WordPress</p>
            <p>Node Js</p>
          </div>
        </div>
      </div>
      <div className="services-grid2">
        <div className="service-card">
          <img
            src="https://www.nijwebsolution.com/public/front/assets/img/uiw.png"
            alt="UI/UX Design"
          />
          <div className="contact">
            <h2>UI/UX Design</h2>
            <p>Photoshop</p>
            <p>Illustrator</p>
            <p>Adobe XD</p>
            <p>Sketch</p>
            <p>Figma</p>
          </div>
        </div>
        <div className="service-card">
          <img
            src="https://www.nijwebsolution.com/public/front/assets/img/erp.jpg"
            alt="ERP Solution"
          />
          <div className="contact">
            <h2>ERP Solution</h2>
            <p>Connect remote locations</p>
            <p>Automate business processes</p>
            <p>Improved user experience</p>
            <p>More traffic to your website</p>
            <p>Lead and conversion generation</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OurWork;
