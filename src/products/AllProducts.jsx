import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import serverURL from "../Services/serverURL";

function safeJSONParse(str, fallback = {}) {
  try {
    return str ? JSON.parse(str) : fallback;
  } catch {
    return fallback;
  }
}

function AllProducts() {
  const [products, setProducts] = useState([]);


  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const res = await axios.get("https://decmart-server.onrender.com/getproducts");
        setProducts(res.data?.data || []);
      } catch (err) {
        console.error(err.response?.data || err.message);
        toast.error("Failed to load products");
      }
    };
    fetchAllProducts();
  }, []);

  // ✅ safer localStorage parsing
  const user = safeJSONParse(localStorage.getItem("user"), {});
  const userId = user?._id || null;

  console.log("User from localStorage:", user);
  console.log("UserId:", userId);

  const addToCart = async (productId) => {
    if (!userId) {
      toast.error("Please log in to add items to cart");
      return;
    }
    try {
      await axios.post("https://decmart-server.onrender.com/cart/add", {
        userId,
        productId,
        quantity: 1,
      });
      toast.success("Added to cart!");
    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error("Failed to add to cart");
    }
  };

  const addToWishlist = async (productId) => {
    if (!userId) {
      toast.error("Please log in to add items to wishlist");
      return;
    }
    try {
      await axios.post("https://decmart-server.onrender.com/wishlist/add", {
        userId,
        productId,
      });
      toast.success("Added to wishlist!");
    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error("Failed to add to wishlist");
    }
  };

  // Group products by category
  const groupedProducts = products.reduce((acc, item) => {
    const category = item.category || "Others";
    if (!acc[category]) acc[category] = [];
    acc[category].push(item);
    return acc;
  }, {});

  return (
    <Container className="py-5">
      <h2 className="text-center text-dark fw-bold mb-4">🛍️ All Products</h2>
      <ToastContainer position="top-center" autoClose={3000} />

      {Object.keys(groupedProducts).map((category) => (
        <div key={category} className="mb-5">
          <h3 className="text-capitalize fw-bold mb-3">{category} Items</h3>
          <Row>
            {groupedProducts[category].map((item) => (
              <Col md={4} lg={3} key={item._id} className="mb-4">
                <Card className="shadow-sm h-100">
                  {item.imageUrl && (
                    <Card.Img
                      variant="top"
                      src={`${serverURL}/uploads/${item.imageUrl}`}
                      alt={item.name}
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                  )}
                  <Card.Body>
                    <Card.Title className="mb-2">{item.name}</Card.Title>
                    <Card.Text className="mb-1">₹{item.price}</Card.Text>
                    <Card.Text className="text-muted">{item.description}</Card.Text>
                    <div className="d-flex justify-content-between">
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => addToCart(item._id)}
                      >
                        🛒 Add to Cart
                      </Button>
                      <Button
                        variant="warning"
                        size="sm"
                        onClick={() => addToWishlist(item._id)}
                      >
                        ❤️ Wishlist
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {groupedProducts[category].length === 0 && (
            <p className="text-center text-muted">No {category} items available.</p>
          )}
        </div>
      ))}
    </Container>
  );
}

export default AllProducts;