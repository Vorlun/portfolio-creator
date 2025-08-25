import "./Hero.scss";
import React from "react";
import hero from "../../assets/hero.png";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero__wrapper">
          <div className="hero__body">
            <h1 className="hero__title">
              <span>I design products </span>
              that delight and inspire people.
            </h1>
            <p className="hero__desc">
              Hi! I’m Jake, a product designer based in Berlin. I create
              user-friendly interfaces for fast-growing startups.
            </p>
            <div className="hero__buttons">
              <button className="hero__btn">Book a call</button>
              <a href="#" className="hero__cv">
                Download CV
              </a>
            </div>
          </div>
          <img src={hero} alt="Hero" className="hero__img" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
