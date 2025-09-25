import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";

const CheckoutPage = () => {
  const { cartItems } = useContext(ShopContext);
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/payment");
  };

  if (cartItems.length === 0)
    return (
      <div className="min-h-screen flex items-center justify-center text-[#4C290C] font-sans bg-[#EDE1D8]">
        <p className="text-xl">Your cart is empty.</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#EDE1D8] p-6 flex flex-col items-center font-sans text-[#4C290C]">
      <h1 className="text-4xl font-bold mb-8">Checkout</h1>

      <div className="flex flex-col md:flex-row gap-8 w-full max-w-6xl">
        {/* Shipping Form */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 bg-white p-8 rounded-2xl shadow-lg flex flex-col gap-6"
        >
          <h2 className="text-2xl font-semibold mb-4">Shipping Information</h2>
          {[
            { name: "name", label: "Full Name" },
            { name: "email", label: "Email Address" },
            { name: "address", label: "Street Address" },
            { name: "city", label: "City" },
            { name: "state", label: "State" },
            { name: "zip", label: "ZIP / Postal Code" },
          ].map((field) => (
            <div key={field.name} className="flex flex-col">
              <label className="mb-1 font-medium">{field.label}</label>
              <input
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                required
                className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A24C1D]"
              />
            </div>
          ))}
          <button
            type="submit"
            className="mt-4 bg-[#A24C1D] text-white py-3 rounded-xl hover:bg-[#872f0c] transition text-lg font-semibold"
          >
            Proceed to Payment
          </button>
        </form>

        {/* Order Summary */}
        <div className="md:w-1/3 bg-white p-6 rounded-2xl shadow-lg flex flex-col gap-4 h-fit">
          <h2 className="text-2xl font-semibold mb-4">Order Summary</h2>
          {cartItems.map((item) => {
            const discountedPrice = Math.round(item.price * 0.9);
            return (
              <div key={item.id} className="flex justify-between items-center mb-2">
                <span>{item.name} x {item.quantity}</span>
                <span>₹{discountedPrice * item.quantity}</span>
              </div>
            );
          })}
          <hr className="my-2" />
          <p className="flex justify-between text-lg font-bold">
            Total:{" "}
            <span>
              ₹
              {cartItems.reduce(
                (total, item) => total + Math.round(item.price * 0.9) * item.quantity,
                0
              )}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
