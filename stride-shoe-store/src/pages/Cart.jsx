import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getCartAPI,
  updateCartQtyAPI,
  removeFromCartAPI,
  getSingleShoeAPI,
  updateShoeAPI,
  placeOrderAPI
} from "../services/allAPI";
import { FaTrash, FaPlus, FaMinus } from "react-icons/fa";
import Swal from "sweetalert2";

function Cart({ refreshCounts }) {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  const loadCart = async () => {
    const res = await getCartAPI();
    if (res.status === 200) setCartItems(res.data);
  };

  useEffect(() => {
    loadCart();
  }, []);

  const handleQtyChange = async (item, delta) => {
    const nextQty = item.quantity + delta;
    if (nextQty <= 0) {
      await handleDeleteItem(item.id);
      return;
    }
    await updateCartQtyAPI(item.id, { ...item, quantity: nextQty });
    await loadCart();
    refreshCounts();
  };

  const handleDeleteItem = async (id) => {
    await removeFromCartAPI(id);
    await loadCart();
    refreshCounts();
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = Math.round(subtotal * 0.18);
  const grandTotal = subtotal + gst;

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;

    await Promise.all(
      cartItems.map(async (item) => {
        const shoeRes = await getSingleShoeAPI(item.shoeId);
        if (shoeRes.status === 200) {
          const currentStock = shoeRes.data.stock;
          const updatedStock = Math.max(0, currentStock - item.quantity);
          await updateShoeAPI(item.shoeId, { ...shoeRes.data, stock: updatedStock });
        }
        await removeFromCartAPI(item.id);
      })
    );

    await placeOrderAPI({
      items: cartItems,
      subtotal,
      gst,
      total: grandTotal,
      createdAt: new Date().toISOString()
    });

    await loadCart();
    refreshCounts();
    Swal.fire("Order Placed!", `Total paid: ₹${grandTotal.toLocaleString()}`, "success");
    navigate("/");
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Shopping Bag</h2>

      {cartItems.length === 0 ? (
        <div className="text-center py-5 bg-light rounded">
          <p className="text-muted mb-3">Your bag is empty.</p>
          <Link to="/" className="btn btn-dark">
            Shop Footwear
          </Link>
        </div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            {cartItems.map((item) => (
              <div key={item.id} className="card mb-3 shadow-sm border-0">
                <div className="row g-0 align-items-center p-2">
                  <div className="col-3 col-sm-2">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="img-fluid rounded"
                      style={{ height: "75px", width: "100%", objectFit: "cover" }}
                    />
                  </div>
                  <div className="col-9 col-sm-5 px-3">
                    <h6 className="fw-bold mb-1">{item.name}</h6>
                    <small className="text-muted d-block">
                      {item.brand} • Size: UK {item.selectedSize}
                    </small>
                    <span className="fw-semibold text-primary">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </span>
                  </div>
                  <div className="col-12 col-sm-5 d-flex justify-content-sm-end align-items-center gap-2 mt-2 mt-sm-0">
                    <button
                      onClick={() => handleQtyChange(item, -1)}
                      className="btn btn-outline-secondary btn-sm"
                    >
                      <FaMinus />
                    </button>
                    <span className="fw-bold px-2">{item.quantity}</span>
                    <button
                      onClick={() => handleQtyChange(item, 1)}
                      className="btn btn-outline-secondary btn-sm"
                    >
                      <FaPlus />
                    </button>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="btn btn-outline-danger btn-sm ms-2"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="col-lg-4">
            <div className="card shadow-sm border-0 p-4 bg-light">
              <h5 className="fw-bold mb-3">Order Summary</h5>
              <div className="d-flex justify-content-between mb-2">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>GST (18%)</span>
                <span>₹{gst.toLocaleString()}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
                <span>Total</span>
                <span>₹{grandTotal.toLocaleString()}</span>
              </div>
              <button onClick={handleCheckout} className="btn btn-dark w-100 btn-lg">
                Checkout & Place Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;