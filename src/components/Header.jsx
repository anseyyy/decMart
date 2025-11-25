import React, { useEffect, useState } from 'react';
import { Navbar, Nav, Container, Button, Badge } from "react-bootstrap";
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCartShopping,
  faAppleWhole,
  faCarrot,
  faBreadSlice,
  faBottleWater,
  faCheese,
  faIceCream
} from '@fortawesome/free-solid-svg-icons';
import axios from "axios";
import './ImageMarquee.css';  

const categories = [
  { label: 'All Groceries', icon: faCartShopping, path: '/allgroceries' },
  { label: 'Fruits', icon: faAppleWhole, path: '/fruits' },
  { label: 'Vegetables', icon: faCarrot, path: '/vegetables' },
  { label: 'Bakery', icon: faBreadSlice, path: '/bakery' },
  { label: 'Beverages', icon: faBottleWater, path: '/beverages' },
  { label: 'Dairy & Cheese', icon: faCheese, path: '/dairy' },
  { label: 'Frozen Foods', icon: faIceCream, path: '/frozen' },
];

function Header() {
  const navigate = useNavigate();

  // Safe parse of user object
  let user = {};
  try {
    const storedUser = localStorage.getItem("user");
    user = storedUser && storedUser !== "undefined" ? JSON.parse(storedUser) : {};
  } catch {
    user = {};
  }

  const isLoggedIn = !!user._id;

  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);

  // Fetch cart & wishlist counts
  useEffect(() => {
    const fetchCounts = async () => {
      if (!user._id) return;
      try {
        const [cartRes, wishlistRes] = await Promise.all([
          axios.get(`https://decmart-server.onrender.com/cart/${user._id}`),
          axios.get(`https://decmart-server.onrender.com/wishlist/${user._id}`)
        ]);
        setCartCount(cartRes.data?.data?.items?.length || 0);
        setWishlistCount(wishlistRes.data?.data?.items?.length || 0);
      } catch (err) {
        console.error("Error fetching counts:", err);
      }
    };
    fetchCounts();
  }, [user._id]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="dec-navbar justify-content-center">
      <Container fluid className="px-4 ms-2 me-2">
        <Navbar.Brand as={Link} to="/" className="fw-bold brand-text">
          DecMart
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="dec-nav" />
        <Navbar.Collapse id="dec-nav" className='ms-5'>
          <Nav className="mx-auto category-nav justify-content-center">
            {categories.map(({ label, icon, path }) => (
              <Nav.Link as={Link} to={path} key={label} className="category-item">
                <FontAwesomeIcon icon={icon} className="category-icon" />
                <span className="category-label">{label}</span>
              </Nav.Link>
            ))}
          </Nav>

          {/* Right side: Wishlist, Cart, Account */}
          <Nav className="ms-auto align-items-center">
            <Nav.Link as={Link} to="/wishlist">
              Wishlist <Badge bg="warning">{wishlistCount}</Badge>
            </Nav.Link>
            <Nav.Link as={Link} to="/cart">
              Cart <Badge bg="success">{cartCount}</Badge>
            </Nav.Link>

            {isLoggedIn ? (
              <div className="d-flex align-items-center ms-3">
                <span className="text-light fw-bold me-2">
                  {user.name || "User"}
                </span>
                <Button
                  variant="outline-light"
                  size="sm"
                  onClick={handleLogout}
                >
                  Logout
                </Button>
              </div>
            ) : (
              <Nav.Link as={Link} to="/login">Account</Nav.Link>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;