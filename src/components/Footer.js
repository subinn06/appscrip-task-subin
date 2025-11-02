import React from "react";

const Footer = () => {
  return (
    <footer className="site-footer-dark">
      <div className="container footer-top">
        <div className="newsletter">
          <h3>BE THE FIRST TO KNOW</h3>
          <p>Sign up for updates from mettā muse.</p>
          <div className="subscribe-row">
            <input placeholder="Enter your e-mail..." />
            <button className="btn-ghost">SUBSCRIBE</button>
          </div>
        </div>

        <div className="contact">
          <h4>CONTACT US</h4>
          <p>+44 221 133 5360</p>
          <p>customercare@mettamuse.com</p>
          <h4 style={{ marginTop: 18 }}>CURRENCY</h4>
          <p>• USD</p>
          <p style={{ fontSize: '10px'}}>Transactions will be completed in Euros and a currency reference is available on hover</p>
        </div>
      </div>

      <hr style={{ color: '#fff', marginLeft: '120px', marginRight: '120px'}}/>

      <div className="container footer-links-grid">
        <div>
          <ul style={{ listStyleType: 'none'}}>
            <li style={{ fontWeight: '800'}}>mettā muse</li>
            <li>About Us</li>
            <li>Stories</li>
            <li>Artisans</li>
            <li>Boutiques</li>
            <li>Contact Us</li>
            <li>EU Compliances Docs</li>
          </ul>
        </div>

        <div>
          <ul style={{ listStyleType: 'none'}}>
            <li style={{ fontWeight: '700'}}>QUICK LINKS</li>
            <li>Orders & Shipping</li>
            <li>Join/Login as a Seller</li>
            <li>Payment & Pricing</li>
            <li>Return & Refunds</li>
            <li>FAQs</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        <div>
          <p style={{ fontWeight: '700'}}>FOLLOW US</p>
          <div className="socials">IG | IN</div>
          <h4 style={{ marginTop: 18 }}>mettā muse ACCEPTS</h4>
          <div className="payments">GPay | Mastercard | PayPal | Amex | Apple Pay</div>
        </div>
      </div>

      <div className="container footer-bottom">
        <div>Copyright © 2023 mettamuse. All rights reserved.</div>
      </div>
    </footer>
  );
}

export default Footer;