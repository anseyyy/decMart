import React, { useState, useEffect } from "react";
import { Container, Row, Col, Button, Table } from "react-bootstrap";
import { FaShoppingCart, FaTrashAlt, FaCheckCircle } from "react-icons/fa";
import axios from "axios";
import "./Css.css";

function Cart() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const userId = user?._id;
  const [cartItems, setCartItems] = useState([]);

  // Fetch cart from backend
  const fetchCart = async () => {
    if (!userId) return;
    try {
      const res = await axios.get(`https://decmart-server.onrender.com/cart/${userId}`);
      setCartItems(res.data.data.items || []);
    } catch (err) {
      console.error("Error fetching cart:", err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, [userId]);

  // Update quantity
  const updateQty = async (productId, qty) => {
    try {
      await axios.put("https://decmart-server.onrender.com/cart/update", {
        userId,
        productId,
        quantity: qty,
      });
      await fetchCart(); // refetch to stay in sync
    } catch (err) {
      console.error("Error updating quantity:", err);
    }
  };

  // Remove item
  const removeItem = async (productId) => {
    try {
      await axios.post("https://decmart-server.onrender.com/cart/remove", {
        userId,
        productId,
      });
      await fetchCart(); // refetch after removal
    } catch (err) {
      console.error("Error removing item:", err);
    }
  };

  // Checkout
  const checkout = async () => {
    try {
      await axios.post("https://decmart-server.onrender.com/cart/checkout", { userId });
      alert("Checkout successful!");
      await fetchCart(); // refetch to clear cart
    } catch (err) {
      console.error("Checkout error:", err);
    }
  };

  // Calculate total
  const total = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="cart-bg">
      <Container className="cart-page py-5 mb-5">
        <h2 className="text-center mb-4 cart-title">
          <FaShoppingCart className="me-2 text-success" /> Your Grocery Cart
        </h2>

        {cartItems.length === 0 ? (
          <p className="text-center text-muted">Your cart is empty.</p>
        ) : (
          <>
            <Table striped bordered hover responsive className="cart-table shadow-lg">
              <thead className="table-success">
                <tr>
                  <th>Product</th>
                  <th>Price (₹)</th>
                  <th>Quantity</th>
                  <th>Subtotal (₹)</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.product._id}>
                    <td>{item.product.name}</td>
                    <td>{item.product.price}</td>
                    <td>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          updateQty(item.product._id, parseInt(e.target.value))
                        }
                        className="qty-input"
                      />
                    </td>
                    <td>{item.product.price * item.quantity}</td>
                    <td>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => removeItem(item.product._id)}
                      >
                        <FaTrashAlt /> Remove
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>

            <Row className="mt-4">
              <Col className="text-end">
                <h4>Total: ₹{total}</h4>
                <Button variant="success" className="mt-2" onClick={checkout}>
                  <FaCheckCircle className="me-2" /> Proceed to Checkout
                </Button>
              </Col>
            </Row>
          </>
        )}
      </Container>
    </div>
  );
}

export default Cart;