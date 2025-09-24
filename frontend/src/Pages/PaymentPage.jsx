import { useContext, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";

const PaymentPage = () => {
  const { cartItems, setCartItems } = useContext(ShopContext);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const discount = 0.1;
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * (1 - discount) * item.quantity,
    0
  );

  const handlePayment = async () => {
    setLoading(true);
    try {
      const response = await axios.post("http://localhost:8000/create-order", {
        amount: totalAmount * 100,
      });

      const { id: order_id, amount, currency } = response.data;

      const options = {
        key: "RAZORPAY_KEY_ID",
        amount,
        currency,
        name: "Kolam Studio",
        description: "Purchase from Kolam Studio",
        order_id,
        handler: () => {
          setStatus("success");
          setCartItems([]);
        },
        modal: { ondismiss: () => setStatus("failed") },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch {
      setStatus("failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#EDE1D8] flex items-center justify-center p-6 font-sans text-[#4C290C]">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md text-center flex flex-col gap-6">
        <h1 className="text-3xl font-bold mb-2">Payment</h1>

        {status === "success" ? (
          <p className="text-green-600 text-2xl font-semibold">
            🎉 Payment Successful! Thank you for your order.
          </p>
        ) : status === "failed" ? (
          <p className="text-red-600 text-2xl font-semibold">
            ❌ Payment Failed! Please try again.
          </p>
        ) : (
          <>
            <p className="text-xl font-medium mb-4">
              Total Amount: ₹{totalAmount}
            </p>
            <button
              onClick={handlePayment}
              disabled={loading}
              className="bg-[#A24C1D] text-white py-3 rounded-xl hover:bg-[#872f0c] transition text-lg font-semibold"
            >
              {loading ? "Processing..." : "Pay Now"}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentPage;
