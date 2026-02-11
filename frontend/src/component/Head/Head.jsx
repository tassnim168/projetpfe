import React from 'react';
import './Head.css';
import { assets } from '../../assets/assets';

const Head = () => {
  return (
    <div className="hero-container">
      <div className="hero-content">
        {/* Titre principal comme dans l’image */}
        <h2 className="main-title">
          Optimisez vos opérations avec des scanners codes-barres haute performance.
        </h2>

        <div className="sous-text">
          <p>Des solutions professionnelles pour la logistique, le retail et l'industrie</p>
        </div>

        <div className="button">
          <button>
            view more
            <img src={assets.qrcode} alt="QR Code" className="qrcode-in-button" />
          </button>
        </div>
      </div>

      <img
        src={assets.scanner}
        alt="Scanner codes-barres professionnel"
        className="scannerimage"
      />
    </div>
  );
};

export default Head;