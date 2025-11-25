import React from 'react';
import { Card, Row, Col, Container } from 'react-bootstrap';
import { FaLeaf } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './ImageMarquee.css';

const hotItems = [
  {
    title: 'Fresh Apples',
    image: '/images/apple.png',
    price: '₹199/kg',
    offerPrice: '₹149/kg*',
    note: '*Limited Time Offer',
    path: '/fruits'
  },
  {
    title: 'Organic Vegetables',
    image: '/images/organic.png',
    price: 'Starting at ₹49*',
    note: '*Farm Fresh Daily',
    path: '/vegetables'
  },
  {
    title: 'Dairy Essentials',
    image: '/images/daily.png',
    price: 'Starting at ₹30*',
    note: '*Pure & Healthy',
    path: '/dairy'
  },
  {
    title: 'Snacks & Beverages',
    image: '/images/snack.png',
    price: 'Starting at ₹20*',
    note: '*Best Sellers',
    path: '/beverages'
  }
];

function WhatsHot() {
  return (
       
    <Container fluid className="whats-hot-container py-5">
      <h2 className="section-title text-center mb-4">
        <FaLeaf className="me-2 text-success" /> Trending in Groceries
      </h2>
      <Row className="justify-content-center">
        {hotItems.map((item, index) => (
          <Col xs={12} sm={6} md={4} lg={3} key={index} className="mb-4">
            <Link to={item.path} className="card-link">
              <Card className="hot-card shadow-lg h-100">
                <div className="hot-img-wrapper">
                  <Card.Img
                    variant="top"
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="hot-img"
                  />
                </div>
                <Card.Body className="text-center">
                  <Card.Title className="hot-title">{item.title}</Card.Title>
                  <Card.Text className="hot-price">
                    {item.offerPrice ? (
                      <>
                        <span className="strike">{item.price}</span>{" "}
                        <span className="highlight">{item.offerPrice}</span>
                      </>
                    ) : (
                      item.price
                    )}
                  </Card.Text>
                  <Card.Text className="hot-note">{item.note}</Card.Text>
                </Card.Body>
              </Card>
            </Link>
          </Col>
        ))}
      </Row>
    </Container>




  );
}

export default WhatsHot;