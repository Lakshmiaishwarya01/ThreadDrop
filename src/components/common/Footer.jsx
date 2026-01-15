import React from 'react';
import '../styles/footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="row gy-4 gx-5">
          {/* Brand Column */}
          <div className="col-lg-4 col-md-6">
            <h5 className="fw-bold mb-4 text-dark">THREAD<span className="text-primary">DROP</span></h5>
            <p className="text-muted mb-4 pe-lg-5">
              Redefining street style with premium organic cotton. We believe in quality over quantity and style that lasts seasons, not weeks.
            </p>
            <div className="social-links d-flex gap-3">
              <a href="#" className="social-icon"><i className="bi bi-instagram"></i></a>
              <a href="#" className="social-icon"><i className="bi bi-twitter-x"></i></a>
              <a href="#" className="social-icon"><i className="bi bi-tiktok"></i></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-6">
            <h6 className="fw-bold mb-4">Shop</h6>
            <ul className="list-unstyled footer-links">
              <li><a href="#">New Arrivals</a></li>
              <li><a href="#">Best Sellers</a></li>
              <li><a href="#">Men's Tees</a></li>
              <li><a href="#">Women's Tees</a></li>
            </ul>
          </div>

          {/* Company */}
          <div className="col-lg-2 col-6">
            <h6 className="fw-bold mb-4">Company</h6>
            <ul className="list-unstyled footer-links">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Sustainability</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-lg-4 col-md-6">
            <h6 className="fw-bold mb-4">Join the Club</h6>
            <p className="text-muted small">Subscribe for early access to drops and exclusive discounts.</p>
            <div className="newsletter-form mt-3">
              <div className="input-group">
                <input type="email" className="form-control rounded-start-pill border-0 px-4" placeholder="Email address" />
                <button className="btn btn-primary rounded-end-pill px-4" type="button">Join</button>
              </div>
            </div>
          </div>
        </div>

        <hr className="my-5 opacity-10" />

        <div className="row align-items-center pb-4">
          <div className="col-md-6 text-center text-md-start">
            <p className="text-muted small mb-0">© {currentYear} ThreadDrop Inc. All rights reserved.</p>
          </div>
          <div className="col-md-6 text-center text-md-end mt-3 mt-md-0">
            <ul className="list-inline mb-0 small">
              <li className="list-inline-item mx-2"><a href="#" className="text-muted text-decoration-none">Privacy Policy</a></li>
              <li className="list-inline-item mx-2"><a href="#" className="text-muted text-decoration-none">Terms of Service</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;