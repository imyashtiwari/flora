import React from 'react';
import './Hero.css';
import heroHand from '../Assets/HERO-HAND.png';
import rightArrow from '../Assets/right-arrow.png';
import Hero_image from '../Assets/Hero_image.png';


const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-left">
        <h2>FOR NEW ARRIVALS ONLY</h2>
        <div>
          <div className="hero-hand-icon"></div>
          <p>NEW</p>
          <img src={heroHand} alt="New arrival hand icon" />
        </div>
        <p>Collection</p>
        <p>For Everyone</p>
      </div>

      <div className="hero-latest-btn">
        <div>Latest Collection</div>
        <img src={rightArrow} alt="Right arrow" />
      </div>

      <div className="hero-right">
        <img src={Hero_image} alt="Flora seasonal collection" />
      </div>
    </div>
  );
};

export default Hero;
