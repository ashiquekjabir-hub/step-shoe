import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import ShoeDetails from "./pages/ShoeDetails";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import ManageStock from "./pages/ManageStock";
import { getCartAPI, getWishlistAPI } from "./services/allAPI";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [showIntro, setShowIntro] = useState(true);

  const refreshCounts = async () => {
    const [cartRes, wishRes] = await Promise.all([getCartAPI(), getWishlistAPI()]);
    if (cartRes.status === 200) {
      const totalQty = cartRes.data.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalQty);
    }
    if (wishRes.status === 200) {
      setWishlistCount(wishRes.data.length);
    }
  };

  useEffect(() => {
    refreshCounts();
  }, []);

  return (
    <BrowserRouter>
    {showIntro && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex flex-column justify-content-center align-items-center bg-dark text-white"
          style={{ zIndex: 2000 }}
        >
          <img
            src="/shoegif,jpg.png.gif"
            alt="Welcome to Step Standard"
            className="img-fluid rounded mb-3"
            style={{ maxWidth: "360px" }}
          />
          <h3 className="fw-bold mb-3">Step Standard</h3>
          <button
            type="button"
            onClick={() => setShowIntro(false)}
            className="btn btn-warning btn-sm fw-semibold"
          >
            Enter Store
          </button>
        </div>
      )}
      <Header
        cartCount={cartCount}
        wishlistCount={wishlistCount}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <main className="min-vh-100">
        <Routes>
          <Route
            path="/"
            element={<Home searchQuery={searchQuery} refreshCounts={refreshCounts} />}
          />
          <Route
            path="/shoe/:id"
            element={<ShoeDetails refreshCounts={refreshCounts} />}
          />
          <Route path="/cart" element={<Cart refreshCounts={refreshCounts} />} />
          <Route
            path="/wishlist"
            element={<Wishlist refreshCounts={refreshCounts} />}
          />
          <Route
            path="/manage"
            element={<ManageStock refreshCounts={refreshCounts} />}
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;