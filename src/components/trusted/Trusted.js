import "./Trusted.scss";
import tr1 from "../../assets/tr1.png";
import tr2 from "../../assets/tr2.png";
import tr3 from "../../assets/tr3.png";
import tr4 from "../../assets/tr4.png";

import React from "react";

const Trusted = () => {
  return (
    <section className="trusted">
      <div className="trusted-center">
        <h5 className="trusted-title">Trusted by</h5>
        <div className="trusted-wrapper">
          <img src={tr1} alt="" />
          <img src={tr2} alt="" />
          <img src={tr3} alt="" />
          <img src={tr4} alt="" />
        </div>
      </div>
    </section>
  );
};

export default Trusted;
