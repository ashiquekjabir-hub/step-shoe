import React from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart, FaEye } from "react-icons/fa";

function ShoeCard({ shoe, isWishlisted, onToggleWishlist }) {
  return (
    <div className="card h-100 shadow-sm border-0 position-relative">
      {/* Stock Status Badge */}
      <span
        className={`badge position-absolute top-0 start-0 m-2 ${
          shoe.stock > 0 ? "bg-dark" : "bg-danger"
        }`}
      >
        {shoe.stock > 0 ? `${shoe.stock} Left` : "Out of Stock"}
      </span>

      {/* Wishlist Toggle Button */}
      <button
        onClick={() => onToggleWishlist(shoe)}
        className="btn btn-light rounded-circle position-absolute top-0 end-0 m-2 shadow-sm"
        title="Save to Wishlist"
      >
        {isWishlisted ? <FaHeart className="text-danger" /> : <FaRegHeart />}
      </button>

      <img
        src={shoe.image}
        className="card-img-top"
        alt={shoe.name}
        style={{ height: "220px", objectFit: "cover" }}
      />

      <div className="card-body d-flex flex-column">
        <small className="text-uppercase text-muted fw-semibold">
          {shoe.brand} • {shoe.category}
        </small>
        <h5 className="card-title mt-1 fw-bold">{shoe.name}</h5>
        <p className="fs-5 fw-bold text-primary mb-3">₹{shoe.price.toLocaleString()}</p>

        <Link
          to={`/shoe/${shoe.id}`}
          className="btn btn-outline-dark mt-auto w-100 d-flex align-items-center justify-content-center gap-2"
        >
          <FaEye /> Select Size & View
        </Link>
      </div>
    </div>
  );
}

export default ShoeCard;