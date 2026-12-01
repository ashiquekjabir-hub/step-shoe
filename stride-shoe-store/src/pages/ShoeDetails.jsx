import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getSingleShoeAPI, getCartAPI, addToCartAPI, updateCartQtyAPI } from "../services/allAPI";
import Swal from "sweetalert2";

function ShoeDetails({ refreshCounts }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [shoe, setShoe] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);

  useEffect(() => {
    const fetchShoe = async () => {
      const res = await getSingleShoeAPI(id);
      if (res.status === 200) setShoe(res.data);
    };
    fetchShoe();
  }, [id]);

  const handleAddToCart = async () => {
    if (!selectedSize) {
      Swal.fire("Select a Size", "Please pick a UK shoe size before adding to cart.", "warning");
      return;
    }

    const cartRes = await getCartAPI();
    const existingItem = cartRes.data.find(
      (item) => item.shoeId === shoe.id && item.selectedSize === selectedSize
    );

    if (existingItem) {
      await updateCartQtyAPI(existingItem.id, {
        ...existingItem,
        quantity: existingItem.quantity + 1
      });
    } else {
      await addToCartAPI({
        shoeId: shoe.id,
        name: shoe.name,
        brand: shoe.brand,
        price: shoe.price,
        image: shoe.image,
        selectedSize,
        quantity: 1
      });
    }

    refreshCounts();
    Swal.fire("Added to Bag!", `${shoe.name} (UK ${selectedSize}) added to your cart.`, "success");
    navigate("/cart");
  };

  if (!shoe) return <div className="text-center py-5">Loading product...</div>;

  return (
    <div className="container py-5">
      <div className="row g-4 align-items-center">
        <div className="col-md-6">
          <img src={shoe.image} alt={shoe.name} className="img-fluid rounded shadow" />
        </div>
        <div className="col-md-6">
          <span className="badge bg-secondary mb-2">{shoe.category}</span>
          <h2 className="fw-bold">{shoe.brand} {shoe.name}</h2>
          <h3 className="text-primary fw-bold my-3">₹{shoe.price.toLocaleString()}</h3>
          <p className="text-muted">{shoe.description}</p>

          <div className="my-4">
            <label className="fw-semibold d-block mb-2">Select Size (UK):</label>
            <div className="d-flex gap-2 flex-wrap">
              {shoe.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`btn ${selectedSize === size ? "btn-dark" : "btn-outline-secondary"}`}
                >
                  UK {size}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={shoe.stock === 0}
            className="btn btn-dark btn-lg w-100"
          >
            {shoe.stock > 0 ? "Add to Shopping Bag" : "Sold Out"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShoeDetails;