import React from "react";
import { Link } from "react-router-dom";
import { FaShoppingBag, FaHeart, FaBoxes, FaSearch } from "react-icons/fa";

function Header({ cartCount, wishlistCount, searchQuery, setSearchQuery }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to="/">
          <img
            src="/shoelog.png.jpg"
            alt=""
            width="40"
            height="40"
            className="rounded-circle bg-white"
            style={{ objectFit: "cover" }}
          />
          <span>Step Standard</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#strideNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="strideNav">
          <div className="input-group mx-lg-auto my-2 my-lg-0" style={{ maxWidth: "340px" }}>
            <span className="input-group-text bg-white border-0">
              <FaSearch className="text-muted" />
            </span>
            <input
              type="text"
              className="form-control border-0"
              placeholder="Search shoes or brands..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <ul className="navbar-nav ms-auto align-items-lg-center gap-2">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Catalog
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link d-flex align-items-center gap-1" to="/wishlist">
                <FaHeart className="text-danger" />
                <span>Wishlist</span>
                <span className="badge bg-danger rounded-pill">{wishlistCount}</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link d-flex align-items-center gap-1" to="/cart">
                <FaShoppingBag className="text-warning" />
                <span>Bag</span>
                <span className="badge bg-warning text-dark rounded-pill">{cartCount}</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link className="btn btn-outline-light btn-sm d-flex align-items-center gap-1" to="/manage">
                <FaBoxes />
                <span>Inventory</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;