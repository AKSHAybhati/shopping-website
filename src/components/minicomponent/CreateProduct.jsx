import React, { useState } from "react";
import axios from "axios";

const CreateProduct = ({ onSuccess, onCancel }) => {
  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    image: "",
    category: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const createProduct = async () => {
    try {
      const res = await axios.post(
        "https://fakestoreapi.com/products",
        form
      );

      console.log("Created:", res.data);
      alert("Product Created ✅");
      onSuccess?.();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex flex-col gap-3 w-full max-w-sm">

      <input
        name="title"
        placeholder="Title"
        onChange={handleChange}
        className="border border-gray-300 p-2 rounded w-full"
      />

      <input
        name="price"
        placeholder="Price"
        onChange={handleChange}
        className="border border-gray-300 p-2 rounded w-full"
      />

      <input
        name="image"
        placeholder="Image URL"
        onChange={handleChange}
        className="border border-gray-300 p-2 rounded w-full"
      />

      <input
        name="category"
        placeholder="Category"
        onChange={handleChange}
        className="border border-gray-300 p-2 rounded w-full"
      />

      <textarea
        name="description"
        placeholder="Description"
        onChange={handleChange}
        className="border border-gray-300 p-2 rounded w-full min-h-[80px]"
      />

      <div className="flex gap-2">
        <button
          onClick={createProduct}
          className="bg-black text-white p-2 flex-1 rounded"
        >
          Create Product
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="border border-gray-300 p-2 rounded hover:bg-gray-50"
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );
};

export default CreateProduct;
