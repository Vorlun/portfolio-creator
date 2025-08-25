import "./Testimonial.scss";
import testimonialImg from "../../assets/testimonial.png";
import React from "react";

const Testimonial = () => {
  return (
    <section className="testimonial">
      <div className="container">
        <div className="testimonial__header">
          <h2 className="testimonial__subtitle">Testimonials</h2>
          <h2 className="testimonial__title">Word on the street</h2>
        </div>

        <div className="testimonial__content">
          <img
            src={testimonialImg}
            alt="Client testimonial"
            className="testimonial__image"
          />

          <div className="testimonial__body">
            <p className="testimonial__text">
              Jade helped us build a software so intuitive that it didn't need a
              walkthrough. He solved complex problems with brilliant design.
            </p>

            <div className="testimonial__footer">
              <div className="testimonial__author">
                <h5 className="testimonial__author-name">John Frankin</h5>
                <p className="testimonial__author-role">
                  Founder, Double Bunch
                </p>
              </div>

              <div className="testimonial__controls">
                <button className="testimonial__btn">{"<"}</button>
                <button className="testimonial__btn">{">"}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
