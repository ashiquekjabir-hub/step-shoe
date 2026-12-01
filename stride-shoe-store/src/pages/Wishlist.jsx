import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getWishlistAPI, removeFromWishlistAPI } from "../services/allAPI";
import { FaTrash, FaEye } from "react-icons/fa";

function Wishlist({ refreshCounts }) {
  const [items, setItems] = useState([]);

  const fetchWishlist = async () => {
    const res = await getWishlistAPI();
    if (res.status === 200) setItems(res.data);
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (id) => {
    await removeFromWishlistAPI(id);
    await fetchWishlist();
    refreshCounts();
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Saved Wishlist</h2>
      {items.length === 0 ? (
        <div className="text-center py-5 bg-light rounded">
          <p className="text-muted mb-3">Your wishlist is currently empty.</p>
          <Link to="/" className="btn btn-dark">
            Explore Catalog
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          {items.map((item) => (
            <div key={item.id} className="col-sm-6 col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="card-img-top" 
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <small className="text-muted text-uppercase">{item.brand}</small>
                  <h5 className="fw-bold">{item.name}</h5>
                  <p className="fw-bold text-primary">₹{item.price.toLocaleString()}</p>
                  <div className="mt-auto d-flex gap-2">
                    <Link to={`/shoe/${item.shoeId}`} className="btn btn-dark btn-sm flex-grow-1">
                      <FaEye className="me-1" /> Select Size
                    </Link>
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="btn btn-outline-danger btn-sm"
                      title="Remove"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;