import React, { useEffect, useState } from "react";
import { addShoeAPI, updateShoeAPI } from "../services/allAPI";
import Swal from "sweetalert2";

const emptyForm = {
  name: "",
  brand: "",
  category: "Running",
  price: "",
  sizesInput: "7, 8, 9, 10",
  stock: "",
  image: "",
  description: ""
};

function AddShoeModal({ show, onClose, editingShoe, onSaved }) {
  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    if (editingShoe) {
      setFormData({
        name: editingShoe.name,
        brand: editingShoe.brand,
        category: editingShoe.category,
        price: editingShoe.price,
        sizesInput: Array.isArray(editingShoe.sizes)
          ? editingShoe.sizes.join(", ")
          : "7, 8, 9, 10",
        stock: editingShoe.stock,
        image: editingShoe.image,
        description: editingShoe.description
      });
    } else {
      setFormData(emptyForm);
    }
  }, [editingShoe, show]);

  if (!show) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const parsedSizes = formData.sizesInput
      .split(",")
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n) && n > 0);

    const payload = {
      name: formData.name.trim(),
      brand: formData.brand.trim(),
      category: formData.category,
      price: Number(formData.price),
      sizes: parsedSizes.length > 0 ? parsedSizes : [7, 8, 9, 10],
      stock: Number(formData.stock),
      image: formData.image.trim(),
      description: formData.description.trim()
    };

    const res = editingShoe
      ? await updateShoeAPI(editingShoe.id, payload)
      : await addShoeAPI(payload);

    if (res.status === 200 || res.status === 201) {
      Swal.fire(
        editingShoe ? "Updated!" : "Added!",
        `${payload.name} has been saved to inventory.`,
        "success"
      );
      onSaved();
      onClose();
    }
  };

  return (
    <div
      className="modal d-block"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.55)" }}
      tabIndex="-1"
    >
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title fw-bold">
              {editingShoe ? "Edit Footwear" : "Add New Footwear"}
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body row g-3">
              <div className="col-md-6">
                <label className="form-label">Shoe Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Brand</label>
                <input
                  type="text"
                  name="brand"
                  className="form-control"
                  value={formData.brand}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Category</label>
                <select
                  name="category"
                  className="form-select"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="Running">Running</option>
                  <option value="Sneakers">Sneakers</option>
                  <option value="Outdoor">Outdoor</option>
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label">Price (₹)</label>
                <input
                  type="number"
                  name="price"
                  className="form-control"
                  min="1"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-4">
                <label className="form-label">Stock Qty</label>
                <input
                  type="number"
                  name="stock"
                  className="form-control"
                  min="0"
                  value={formData.stock}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">UK Sizes (comma-separated)</label>
                <input
                  type="text"
                  name="sizesInput"
                  className="form-control"
                  value={formData.sizesInput}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label">Image URL</label>
                <input
                  type="url"
                  name="image"
                  className="form-control"
                  value={formData.image}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-12">
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  rows="2"
                  className="form-control"
                  value={formData.description}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
            </div>

            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-dark">
                {editingShoe ? "Save Changes" : "Add Shoe"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddShoeModal;