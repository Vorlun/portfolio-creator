import "./Footer.scss";
import React from "react";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__wrapper">
          <div className="footer__header">
            <strong className="footer__title">
              Ready to make something kickass?
            </strong>
            <strong className="footer__title footer__title--blue">
              Let's get on a call.
            </strong>
          </div>

          <div className="footer__body">
            <div className="footer__info">
              <span className="footer__info-title">Portfolio Creator</span>
              <p className="footer__info-address">
                4353 Delaware Avenue, San Francisco, USA
              </p>
              <p className="footer__info-email">hi@thefolio.com</p>
            </div>

            <div className="footer__links">
              <ul className="footer__list">
                <li className="footer__list-item">About</li>
                <li className="footer__list-item">Contact</li>
                <li className="footer__list-item">Dribbble</li>
              </ul>
              <ul className="footer__list">
                <li className="footer__list-item">Service</li>
                <li className="footer__list-item">Blog</li>
                <li className="footer__list-item">Instagram</li>
              </ul>
              <ul className="footer__list">
                <li className="footer__list-item">Experience</li>
                <li className="footer__list-item">Projects</li>
                <li className="footer__list-item">Twitter</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
