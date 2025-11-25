import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Fruits() {
  const [fruitItems, setFruitItems] = useState([]);

  useEffect(() => {
    const fetchFruitItems = async () => {
      try {
        const res = await axios.get("https://decmart-server.onrender.com/getproducts?category=fruits");
        setFruitItems(res.data?.data || []);
      } catch (err) {
        console.error(err.response?.data || err.message);
        toast.error("Failed to load fruits");
      }
    };
    fetchFruitItems();
  }, []);

  const addToCart = async (productId) => {
    try {
      await axios.post("https://decmart-server.onrender.com/cart/add", { userId: "USER_ID_HERE", productId, quantity: 1 });
      toast.success("Added to cart!");
    } catch (err) { toast.error("Failed to add to cart"); }
  };

  const addToWishlist = async (productId) => {
    try {
      await axios.post("https://decmart-server.onrender.com/wishlist/add", { userId: "USER_ID_HERE", productId });
      toast.success("Added to wishlist!");
    } catch (err) { toast.error("Failed to add to wishlist"); }
  };

  return (
    <Container className="py-5">
      <h2 className="text-center text-success fw-bold mb-4">🍎 Fruits</h2>
      <ToastContainer position="top-center" autoClose={3000} />
      <Row>
        {fruitItems.map((item) => (
          <Col md={4} lg={3} key={item._id} className="mb-4">
            <Card className="shadow-sm h-100">
              {item.imageUrl && <Card.Img variant="top" src={item.imageUrl} alt={item.name} style={{ height: "200px", objectFit: "cover" }} />}
              <Card.Body>
                <Card.Title>{item.name}</Card.Title>
                <Card.Text>₹{item.price}</Card.Text>
                <Card.Text className="text-muted">{item.description}</Card.Text>
                <div className="d-flex justify-content-between">
                  <Button variant="success" size="sm" onClick={() => addToCart(item._id)}>🛒 Add to Cart</Button>
                  <Button variant="warning" size="sm" onClick={() => addToWishlist(item._id)}>❤️ Wishlist</Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Fruits;