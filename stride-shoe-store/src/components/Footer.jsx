import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
        <div>
          <span className="fw-bold">Step Standard</span>
          <span className="text-secondary ms-2 small">
            React + JSON Server Footwear Catalog & Inventory Demo
          </span>
        </div>

        <div className="d-flex gap-3 small">
          <Link to="/" className="text-light text-decoration-none">
            Catalog
          </Link>
          <Link to="/wishlist" className="text-light text-decoration-none">
            Wishlist
          </Link>
          <Link to="/cart" className="text-light text-decoration-none">
            Bag
          </Link>
          <Link to="/manage" className="text-light text-decoration-none">
            Inventory
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;