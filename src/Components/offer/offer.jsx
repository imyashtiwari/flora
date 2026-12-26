import React from 'react';
import offerImg from '../Assets/offer.png';
import './offer.css';
const Offer = () => {
  return (
    <div>
      <div className="offer-image">
        <img src={offerImg} alt="" />
      </div>
    </div>
  );
};

export default Offer;
