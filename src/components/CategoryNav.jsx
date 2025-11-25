import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css'; 
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faCartShopping, 
  faAppleWhole, 
  faCarrot, 
  faFish, 
  faBreadSlice, 
  faBottleWater, 
  faCheese, 
  faIceCream 
} from '@fortawesome/free-solid-svg-icons';

const categories = [
  { label: 'All Groceries', icon: faCartShopping, path: '/allgroceries' },
  { label: 'Fruits', icon: faAppleWhole, path: '/fruits' },
  { label: 'Vegetables', icon: faCarrot, path: '/vegetables' },
  { label: 'Bakery', icon: faBreadSlice, path: '/bakery' },
  { label: 'Beverages', icon: faBottleWater, path: '/beverages' },
  { label: 'Dairy & Cheese', icon: faCheese, path: '/dairy' },
  { label: 'Frozen Foods', icon: faIceCream, path: '/frozen' },
];

function CategoryNav() {
  return (
    <div className="category-nav w-100 d-flex justify-content-center align-items-center m-3 rounded me-5 ms-5">
      {categories.map(({ label, icon, path, highlight }) => (
        <Link to={path} className={`category-item ${highlight ? 'highlight' : ''}`} key={label}>
          <FontAwesomeIcon icon={icon} className="category-icon" />
          <span className="category-label">{label}</span>
        </Link>
      ))}
    </div>
  );
}

export default CategoryNav;