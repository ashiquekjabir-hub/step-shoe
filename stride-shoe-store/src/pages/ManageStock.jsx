import React, { useEffect, useState } from "react";
import { getAllShoesAPI, deleteShoeAPI } from "../services/allAPI";
import AddShoeModal from "../components/AddShoeModal";
import { FaPlus, FaEdit, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";

function ManageStock({ refreshCounts }) {
  const [shoes, setShoes] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingShoe, setEditingShoe] = useState(null);

  const fetchShoes = async () => {
    const res = await getAllShoesAPI();
    if (res.status === 200) setShoes(res.data);
  };

  useEffect(() => {
    fetchShoes();
  }, []);

  const openAddModal = () => {
    setEditingShoe(null);
    setModalOpen(true);
  };

  const openEditModal = (shoe) => {
    setEditingShoe(shoe);
    setModalOpen(true);
  };

  const handleDelete = async (shoe) => {
    const confirm = await Swal.fire({
      title: `Delete ${shoe.name}?`,
      text: "This removes the shoe from the catalog.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it"
    });

    if (confirm.isConfirmed) {
      await deleteShoeAPI(shoe.id);
      await fetchShoes();
      refreshCounts();
      Swal.fire("Deleted!", "Footwear removed from catalog.", "success");
    }
  };

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">Inventory Management</h2>
        <button onClick={openAddModal} className="btn btn-dark d-flex align-items-center gap-2">
          <FaPlus /> Add New Shoe
        </button>
      </div>

      <div className="table-responsive shadow-sm rounded bg-white">
        <table className="table table-hover align-middle mb-0">
          <thead className="table-dark">
            <tr>
              <th>Shoe</th>
              <th>Brand</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th className="text-end">Actions</th>
            </tr>
          </thead>
          <tbody>
            {shoes.map((shoe) => (
              <tr key={shoe.id}>
                <td className="fw-semibold">{shoe.name}</td>
                <td>{shoe.brand}</td>
                <td>{shoe.category}</td>
                <td>₹{shoe.price.toLocaleString()}</td>
                <td>
                  <span className={`badge ${shoe.stock > 0 ? "bg-success" : "bg-danger"}`}>
                    {shoe.stock}
                  </span>
                </td>
                <td className="text-end">
                  <button
                    onClick={() => openEditModal(shoe)}
                    className="btn btn-outline-primary btn-sm me-2"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => handleDelete(shoe)}
                    className="btn btn-outline-danger btn-sm"
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AddShoeModal
        show={modalOpen}
        onClose={() => setModalOpen(false)}
        editingShoe={editingShoe}
        onSaved={() => {
          fetchShoes();
          refreshCounts();
        }}
      />
    </div>
  );
}

export default ManageStock;