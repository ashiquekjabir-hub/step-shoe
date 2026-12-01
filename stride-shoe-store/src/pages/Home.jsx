import React, { useEffect, useState } from "react";
import ShoeCard from "../components/ShoeCard";
import FilterBar from "../components/FilterBar";
import {
  getAllShoesAPI,
  getWishlistAPI,
  addToWishlistAPI,
  removeFromWishlistAPI
} from "../services/allAPI";
import Swal from "sweetalert2";

function Home({ searchQuery, refreshCounts }) {
  const [shoes, setShoes] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  const loadCatalogData = async () => {
    const [shoesRes, wishRes] = await Promise.all([getAllShoesAPI(), getWishlistAPI()]);
    if (shoesRes.status === 200) setShoes(shoesRes.data);
    if (wishRes.status === 200) setWishlist(wishRes.data);
  };

  useEffect(() => {
    loadCatalogData();
  }, []);

  const handleToggleWishlist = async (shoe) => {
    const existing = wishlist.find((item) => item.shoeId === shoe.id);
    if (existing) {
      await removeFromWishlistAPI(existing.id);
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "info",
        title: `Removed ${shoe.name} from wishlist`,
        showConfirmButton: false,
        timer: 1500
      });
    } else {
      await addToWishlistAPI({
        shoeId: shoe.id,
        name: shoe.name,
        brand: shoe.brand,
        category: shoe.category,
        price: shoe.price,
        image: shoe.image
      });
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: `Saved ${shoe.name} to wishlist`,
        showConfirmButton: false,
        timer: 1500
      });
    }
    await loadCatalogData();
    refreshCounts();
  };

  const filteredShoes = shoes
    .filter((shoe) => {
      const matchesCategory =
        selectedCategory === "All" || shoe.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        shoe.name.toLowerCase().includes(q) ||
        shoe.brand.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortOrder === "low-high") return a.price - b.price;
      if (sortOrder === "high-low") return b.price - a.price;
      return 0;
    });

  return (
    <div className="container py-4">
      <div className="p-4 p-md-5 mb-4 rounded-3 bg-dark text-white">
        <span className="badge bg-warning text-dark mb-2">NEW SEASON DROPS</span>
        <h1 className="display-6 fw-bold">Step Into Everyday Performance</h1>
        <p className="col-md-8 text-light mb-0">
          Browse running silhouettes, street sneakers, and trail footwear with live inventory
          and size-specific bag management.
        </p>
      </div>
      <div className="mb-4 text-center">
        <img
          src="/shoegif,jpg.png.gif"
          alt="Featured shoe animation"
          className="img-fluid rounded shadow"
          style={{ maxHeight: "240px", objectFit: "cover" }}
        />
      </div>

      <FilterBar
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      {filteredShoes.length === 0 ? (
        <div className="alert alert-secondary text-center">
          No footwear matches your current filter or search.
        </div>
      ) : (
        <div className="row g-4">
          {filteredShoes.map((shoe) => {
            const isWishlisted = wishlist.some((w) => w.shoeId === shoe.id);
            return (
              <div key={shoe.id} className="col-sm-6 col-lg-4">
                <ShoeCard
                  shoe={shoe}
                  isWishlisted={isWishlisted}
                  onToggleWishlist={handleToggleWishlist}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Home;