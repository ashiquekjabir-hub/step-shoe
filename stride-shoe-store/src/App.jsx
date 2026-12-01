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