import "./Service.scss";
import React from "react";
import srvc1 from "../../assets/srvc1.png";
import srvc2 from "../../assets/srvc2.png";
import srvc3 from "../../assets/srvc3.png";

const Service = () => {
  return (
    <section className="service">
      <div className="container">
        <div className="service-center">
          <div className="service-header">
            <h2 className="service-name">Services</h2>
            <h2 className="service-title">
              Design that solves problems, one product at a time.
            </h2>
          </div>

          <div className="service-wrapper">
            <div className="service-card">
              <img src={srvc1} alt="" />
              <h5 className="service-card__title">What I can do for you</h5>
              <p className="service-card__desc">
                Faster, better products that your users love. Here's all the
                services I provide:
              </p>
              <ul className="service-lists">
                <li className="service-list">Design Strategy</li>
                <li className="service-list">Web and Mobile App Design</li>
                <li className="service-list">Front-end Development</li>
              </ul>
            </div>
            <div className="service-card">
              <img src={srvc2} alt="" />
              <h5 className="service-card__title">
                Applications I'm fluent in
              </h5>
              <p className="service-card__desc">
                Every designer needs the right tools to do the perfect job.
                Thankfully, I'm multilingual.
              </p>
              <ul className="service-lists">
                <li className="service-list">Sketch</li>
                <li className="service-list">Webflow</li>
                <li className="service-list">Figma</li>
              </ul>
            </div>
            <div className="service-card">
              <img src={srvc3} alt="" />
              <h5 className="service-card__title">What you can expect</h5>
              <p className="service-card__desc">
                I design products that are more than pretty. I make them
                shippable and usable.
              </p>
              <ul className="service-lists">
                <li className="service-list">Clean and functional</li>
                <li className="service-list">Device and user friendly</li>
                <li className="service-list">Efficient and maintainable</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Service;
