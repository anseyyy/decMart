import React, { useState, useEffect } from "react";
import { Container, Row, Col, Table, Button, Form, Card } from "react-bootstrap";
import "./Css.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

function Admin() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  const [NewProduct, setNewProduct] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    image: null, // ✅ file instead of URL
  });

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://decmart-server.onrender.com/getproducts");
        setProducts(res.data.data || []);
      } catch (err) {
        console.error(err.response?.data || err.message);
        toast.error("Failed to load products");
      }
    };
    fetchProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", NewProduct.name);
      formData.append("price", NewProduct.price);
      formData.append("description", NewProduct.description);
      formData.append("category", NewProduct.category);
      if (NewProduct.image) {
        formData.append("image", NewProduct.image); // ✅ Multer handles this
      }

      const res = await axios.post("https://decmart-server.onrender.com/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.status === 201) {
        toast.success("Product added successfully!");
        setProducts([...products, res.data.data]); // update list
        setNewProduct({ name: "", price: "", description: "", category: "", image: null });
      }
    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error("Something went wrong. Try again.");
    }
  };

  const deleteProduct = async (id) => {
    try {
      const res = await axios.delete(`https://decmart-server.onrender.com/products/${id}`);
      if (res.status === 200) {
        toast.success("Product deleted successfully!");
        setProducts(products.filter((p) => p._id !== id));
      }
    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error("Failed to delete product");
    }
  };

  const updateProductCategory = async (id, newCategory) => {
    try {
      await axios.put(`https://decmart-server.onrender.com/updateproduct/${id}`, { category: newCategory });
      toast.success("Category updated!");
      setProducts(
        products.map((p) => (p._id === id ? { ...p, category: newCategory } : p))
      );
    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error("Failed to update category");
    }
  };

  const updateOrderStatus = async (id, newStatus) => {
    try {
      await axios.put(`https://decmart-server.onrender.com/orders/${id}`, { status: newStatus });
      toast.success("Order status updated!");
      setOrders(orders.map((o) => (o._id === id ? { ...o, status: newStatus } : o)));
    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error("Failed to update order status");
    }
  };

  return (
    <Container className="py-5">
      <h2 className="text-center mb-4 text-success fw-bold">🥦 Grocery Admin Panel</h2>
      <ToastContainer position="top-center" autoClose={3000} />

      {/* Add Product */}
      <Card className="mb-5 shadow-lg border-success">
        <Card.Header className="bg-success text-white fw-bold">➕ Add Grocery Product</Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Row className="g-3">
              <Col md={3}>
                <Form.Control
                  className="bg-light"
                  placeholder="Name"
                  value={NewProduct.name}
                  onChange={(e) => setNewProduct({ ...NewProduct, name: e.target.value })}
                />
              </Col>
              <Col md={2}>
                <Form.Control
                  className="bg-light border"
                  placeholder="Price"
                  value={NewProduct.price}
                  onChange={(e) => setNewProduct({ ...NewProduct, price: e.target.value })}
                />
              </Col>
              <Col md={3}>
                <Form.Control
                  className="bg-light border"
                  placeholder="Description"
                  value={NewProduct.description}
                  onChange={(e) =>
                    setNewProduct({ ...NewProduct, description: e.target.value })
                  }
                />
              </Col>
              <Col md={2}>
                <Form.Select
                  value={NewProduct.category}
                  onChange={(e) =>
                    setNewProduct({ ...NewProduct, category: e.target.value })
                  }
                >
                  <option value="">Select Category</option>
                  <option value="fruits">🍎 Fruits</option>
                  <option value="vegetables">🥕 Vegetables</option>
                  <option value="dairy">🥛 Dairy</option>
                  <option value="snacks">🍪 Snacks</option>
                  <option value="beverages">🥤 Beverages</option>
                  <option value="bakery">🍞 Bakery</option>
                </Form.Select>
              </Col>
              <Col md={2}>
                {/* ✅ File input for Multer */}
                <Form.Control
                  type="file"
                  className="bg-light border"
                  onChange={(e) =>
                    setNewProduct({ ...NewProduct, image: e.target.files[0] })
                  }
                />
              </Col>
              <Col md={2}>
                <Button variant="success" type="submit" className="w-100">
                  Add
                </Button>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>

      {/* Product List */}
      <h3 className="mb-3 text-success">📦 Grocery Products</h3>
      <Table striped bordered hover responsive className="shadow-sm">
        <thead className="table-success">
          <tr>
            <th>Name</th>
            <th>Price</th>
            <th>Description</th>
            <th>Category</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id}>
              <td>{p.name}</td>
              <td>₹{p.price}</td>
              <td>{p.description}</td>
              <td>
                <Form.Select
                  size="sm"
                  value={p.category}
                  onChange={(e) => updateProductCategory(p._id, e.target.value)}
                >
                  <option value="fruits">🍎 Fruits</option>
                  <option value="vegetables">🥕 Vegetables</option>
                  <option value="dairy">🥛 Dairy</option>
                  <option value="snacks">🍪 Snacks</option>
                  <option value="beverages">🥤 Beverages</option>
                  <option value="bakery">🍞 Bakery</option>
                </Form.Select>
              </td>
              <td>
                {p.imageUrl && (
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    width="60"
                    className="rounded shadow-sm"
                  />
                )}
              </td>
              <td>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => deleteProduct(p._id)}
                >
                  🗑 Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Orders */}
      <h3 className="mt-5 mb-3 text-success">🛒 Orders</h3>
      <Table striped bordered hover responsive className="shadow-sm">
        <thead className="table-success">
          <tr>
            <th>Order ID</th>
            <th>Status</th>
            <th>Update</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id}>
              <td>{o._id}</td>
              <td>{o.status}</td>
              <td>
                <Form.Select
                  value={o.status}
                  onChange={(e) => updateOrderStatus(o._id, e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Completed">Completed</option>
                </Form.Select>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}

export default Admin;