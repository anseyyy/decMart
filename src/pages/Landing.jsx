import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';
import WhatsHot from '../components/WhatHot';

function Landing() {
    return (
        <div className="landing-page">

            <div className="hero-section">
                <picture>
                    <source media="(min-width:768px)" srcSet="/images/bg-large.jpg" />
                    <img src="/images/bg-small.jpg" alt="Fresh Groceries" className="hero-img" />
                </picture>

                <div className="hero-overlay">

                <div className="hero-text">
                    <h1>Fresh Groceries Delivered to Your Doorstep</h1>
                    <p>Shop fresh fruits, vegetables, dairy, and more with trusted delivery.</p>
                    <Link to="/shop" className="btn btn-success">Start Shopping</Link>
                </div>
                </div>
            </div>

            <div className="delivery-section d-flex justify-content-center align-items-center my-5">
                <img src="/images/delivery.jpeg" alt="Fast Delivery" className="delivery-img" />
                <div className="delivery-text ms-4">
                    <h2>Superfast Delivery</h2>
                    <p>Get your groceries delivered within hours, fresh and hassle-free.</p>
                </div>
            </div>

            <div className="whats-hot my-5">
                <WhatsHot />
            </div>

        </div>
    );
}

export default Landing;