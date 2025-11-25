import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faTwitter, faInstagram, faLinkedin, faYoutube } from "@fortawesome/free-brands-svg-icons";
import "./ImageMarquee.css";

function Footer() {
  return (
    <footer className="dec-footer bg-dark text-light py-5">
      <Container>
        <Row className="text-center">
          {/* Store Info */}
          <Col md={12} className="mb-4">
            <h4 className="fw-bold">DecMart</h4>
            <p className="footer-text">
              Freshness delivered daily — fruits, veggies, dairy, and all your grocery essentials.
            </p>
          </Col>

          {/* Quick Links */}
          <Col md={12} className="mb-4">
            <h6 className="fw-bold">Quick Links</h6>
            <ul className="list-inline">
              <li className="list-inline-item"><a href="/about" className="footer-link">About Us</a></li>
              <li className="list-inline-item"><a href="/contact" className="footer-link">Contact</a></li>
              <li className="list-inline-item"><a href="/recipes" className="footer-link">Recipes</a></li>
              <li className="list-inline-item"><a href="/delivery" className="footer-link">Delivery Info</a></li>
              <li className="list-inline-item"><a href="/privacy" className="footer-link">Privacy Policy</a></li>
            </ul>
          </Col>

          {/* Social Media */}
          <Col md={12} className="mb-4">
            <h6 className="fw-bold">Stay Connected</h6>
            <div className="social-icons">
              <a href="https://facebook.com" className="social"><FontAwesomeIcon icon={faFacebookF} /></a>
              <a href="https://twitter.com" className="social"><FontAwesomeIcon icon={faTwitter} /></a>
              <a href="https://instagram.com" className="social"><FontAwesomeIcon icon={faInstagram} /></a>
              <a href="https://linkedin.com" className="social"><FontAwesomeIcon icon={faLinkedin} /></a>
              <a href="https://youtube.com" className="social"><FontAwesomeIcon icon={faYoutube} /></a>
            </div>
          </Col>

          {/* Copyright */}
          <Col md={12}>
            <small className="footer-copy">
              © {new Date().getFullYear()} DecMart. Freshness you can trust.
            </small>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;