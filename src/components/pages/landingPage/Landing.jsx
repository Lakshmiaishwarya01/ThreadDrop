import React from 'react';
import '../../styles/landing.css';
import Showcase from './ShowCase';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
  <div className="landing-page">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold fs-3" href="#">THREAD<span className="text-primary">DROP</span></a>
          <div className="collapse navbar-collapse justify-content-center">
            <ul className="navbar-nav mb-2 mb-lg-0">
              <li className='nav-item'>
              <Link className="nav-link mx-3" to="/signup">Shop All</Link>
              </li>
              <li className="nav-item"><a className="nav-link mx-3" href="#">New Arrivals</a></li>
              <li className="nav-item"><a className="nav-link mx-3" href="#">Collections</a></li>
            </ul>
          </div>
        </div> 
      </nav>
      
      <Showcase/>
      {/* Hero Section */}
      <header className="hero-section d-flex align-items-center">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <span className="badge bg-soft-primary text-primary mb-3">Summer Collection 2026</span>
              <h1 className="display-2 fw-bold mb-4">Wear Your <br /><span className="text-gradient">Personality.</span></h1>
              <p className="lead mb-5 text-muted">Premium quality sustainable cotton tees designed for the modern minimalist. Limited drops, infinite style.</p>
              <div className="d-flex gap-3">
                <button className="btn btn-primary btn-lg px-5 py-3 rounded-pill shadow">Shop Now</button>
                <button className="btn btn-link text-dark fw-bold text-decoration-none py-3">View Lookbook →</button>
              </div>
            </div>
            <div className="col-lg-6 mt-5 mt-lg-0">
              <div className="hero-img-container">
                <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800" alt="Premium T-shirt" className="img-fluid rounded-4 shadow-lg" />
                <div className="floating-card p-3 shadow-sm bg-white rounded-3">
                  <p className="mb-0 fw-bold">100% Organic Cotton</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      

      {/* Featured Products */}
      <section className="py-5 bg-light">
        <div className="container py-5">
          <div className="d-flex justify-content-between align-items-end mb-5">
            <div>
              <h2 className="fw-bold">Weekly Drops</h2>
              <p className="text-muted">Handpicked styles just for you.</p>
            </div>
            <a href="#" className="text-primary fw-bold">Browse All</a>
          </div>
          <div className="row g-4">
            {[1, 2, 3, 4].map((item) => (
              <div className="col-md-3" key={item}>
                <div className="product-card border-0 bg-transparent">
                  <div className="product-img-wrapper mb-3">
                    <img src={`https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=600`} className="img-fluid rounded-4" alt="Tshirt" />
                    <button className="btn btn-white btn-add-cart shadow-sm">Quick Add +</button>
                  </div>
                  <h6 className="fw-bold mb-1">Essential Oversized Tee</h6>
                  <p className="text-muted mb-0">$32.00</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;