import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="tag-qism">
      <div className="obuna-quti">
        <h2>STAY UPTO DATE ABOUT <br/> OUR LATEST OFFERS</h2>
        <div className="kiritish-qismi">
          <input type="email" placeholder="Enter your email address" className="pochta-input" />
          <button className="obuna-tugma">Subscribe to Newsletter</button>
        </div>
      </div>
      <div className="padval-asosiy">
        <div className="padval-ustun">
          <h1>SHOP.CO</h1>
          <p>We have clothes that suits your style and which you're proud to wear. From women to men.</p>
        </div>
        <div className="padval-ustun">
          <h3>COMPANY</h3>
          <p>About</p><p>Features</p><p>Works</p><p>Career</p>
        </div>
        <div className="padval-ustun">
          <h3>HELP</h3>
          <p>Customer Support</p><p>Delivery Details</p><p>Terms & Conditions</p><p>Privacy Policy</p>
        </div>
        <div className="padval-ustun">
          <h3>FAQ</h3>
          <p>Account</p><p>Manage Deliveries</p><p>Orders</p><p>Payments</p>
        </div>
        <div className="padval-ustun">
          <h3>RESOURCES</h3>
          <p>Free eBooks</p><p>Development Tutorial</p><p>How to - Blog</p><p>Youtube Playlist</p>
        </div>
      </div>

    </footer>
  );
}

export default Footer;
