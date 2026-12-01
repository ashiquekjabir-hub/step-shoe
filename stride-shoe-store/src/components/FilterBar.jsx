import React from "react";

function FilterBar({ selectedCategory, setSelectedCategory, sortOrder, setSortOrder }) {
  const categories = ["All", "Running", "Sneakers", "Outdoor"];

  return (
    <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 p-3 bg-light rounded border">
      <div className="d-flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`btn btn-sm ${
              selectedCategory === cat ? "btn-dark" : "btn-outline-dark"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="d-flex align-items-center gap-2">
        <label className="small fw-semibold text-muted mb-0">Sort:</label>
        <select
          className="form-select form-select-sm"
          style={{ width: "180px" }}
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="default">Featured</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
}

export default FilterBar;