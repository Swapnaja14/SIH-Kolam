import React, { useState, useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { FaEdit, FaTrash } from "react-icons/fa";

const SellerPage = () => {
  const { products, addProduct, setProducts } = useContext(ShopContext);
  const [sellerName, setSellerName] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    category: "Pots",
    price: "",
    image: "",
    desc: "",
  });
  const [editId, setEditId] = useState(null);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    if (
      !formData.name ||
      !formData.price ||
      !formData.image ||
      !formData.desc
    ) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editId
            ? {
                ...p,
                ...formData,
                seller: sellerName,
                price: parseInt(formData.price),
              }
            : p
        )
      );
      setEditId(null);
    } else {
      addProduct({
        ...formData,
        id: Date.now(),
        price: parseInt(formData.price),
        seller: sellerName,
      });
    }

    setFormData({ name: "", category: "Pots", price: "", image: "", desc: "" });
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      desc: product.desc,
    });
    setEditId(product.id);
  };

  const handleDelete = (id) =>
    setProducts((prev) => prev.filter((p) => p.id !== id));

  const sellerProducts = products.filter((p) => p.seller === sellerName);

  return (
    <div className="bg-[#EDE1D8] min-h-screen font-sans text-[#4C290C] p-6">
      <h1 className="text-4xl font-bold text-center mb-8">Artisan Dashboard</h1>
        <>
          {/* Add/Edit Product Form */}
          <div className="max-w-3xl mx-auto bg-white p-6 shadow-lg rounded-2xl mb-12 border border-[#A24C1D]">
            <h2 className="text-2xl font-bold mb-6">
              {editId ? "Edit Product" : "Add New Product"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Product Name"
                value={formData.name}
                onChange={handleChange}
                className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#A24C1D]"
              />
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#A24C1D]"
              >
                <option value="Pots">Pots</option>
                <option value="Bedsheets">Bedsheets</option>
                <option value="Clothes">Clothes</option>
              </select>
              <input
                type="number"
                name="price"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
                className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#A24C1D]"
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setFormData({ ...formData, image: reader.result }); // Save as base64
                    };
                    reader.readAsDataURL(file);
                  }
                }}
                className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#A24C1D]"
              />
              <input
                type="text"
                name="desc"
                placeholder="Description"
                value={formData.desc}
                onChange={handleChange}
                className="col-span-1 md:col-span-2 p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#A24C1D]"
              />
            </div>
            <button
              onClick={handleSubmit}
              className="mt-6 w-full bg-[#A24C1D] text-white py-3 rounded-2xl font-semibold hover:bg-[#872f0c] transition"
            >
              {editId ? "Update Product" : "Add Product"}
            </button>
          </div>

          {/* Seller Products */}
          <div className="max-w-7xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">Your Products</h2>
            {sellerProducts.length === 0 ? (
              <p className="text-center text-lg text-[#4C290C]">
                You haven't added any products yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {sellerProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition cursor-pointer relative"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="p-4 flex flex-col gap-2">
                      <h3 className="text-lg font-bold">{product.name}</h3>
                      <p className="text-sm text-gray-500">{product.seller}</p>
                      <p className="font-semibold text-[#4C290C]">
                        ₹{product.price}
                      </p>
                      <p className="text-sm text-gray-600">{product.desc}</p>

                      <div className="flex justify-between mt-4">
                        <button
                          onClick={() => handleEdit(product)}
                          className="flex items-center gap-2 bg-yellow-500 text-white px-3 py-1 rounded-xl hover:bg-yellow-600 transition"
                        >
                          <FaEdit /> Edit
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="flex items-center gap-2 bg-red-500 text-white px-3 py-1 rounded-xl hover:bg-red-600 transition"
                        >
                          <FaTrash /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
    </div>
  );
};

export default SellerPage;
