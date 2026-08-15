import { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router";

export default function Checkout() {
  const userId = localStorage.getItem("userId");
  const navigate = useNavigate();
  const [address, setAddress] = useState([]);
  const [cart, setCart] = useState(null);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!userId) {
      navigate("/");
      return;
    }

    api.get(`/cart/${userId}`).then((res) => setCart(res.data));
    api.get(`/address/${userId}`).then((res) => {
      setAddress(res.data);
      setSelectedAddress(res.data[0]); //default to first address
    });
  }, [userId, navigate]);

  if (!cart) {
    return <div>Loading...</div>;
  }

  const total = cart.items.reduce(
    (sum, i) => sum + i.quantity * i.productId.price,
    0,
  );

  const handlePlaceOrder = async () => {
    if (!userId) {
      setMessage("Please log in first");
      return;
    }

    if (!selectedAddress) {
      setMessage("Please select an address");
      return;
    }

    try {
      const res = await api.post("/order/place", {
        userId,
        address: selectedAddress,
      });
      navigate(`/order-success/${res.data.orderId}`);
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to place order");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <h2 className="font-semibold mb-2">Select address</h2>
      {address.map((addr) => (
        // <div
        //   key={addr._id}
        //   className={`border p-4 mb-4 rounded cursor-pointer ${selectedAddress?._id === addr._id ? "border-green-500 bg-green-50" : "border-gray-300"}`}
        //   onClick={() => setSelectedAddress(addr)}
        // >
        //   <p>{addr.fullname}</p>
        //   <p>{addr.phone}</p>
        //   <p>
        //     {addr.addressLine}, {addr.city}, {addr.state} - {addr.pincode}
        //   </p>
        // </div>

        <label
          key={addr._id}
          className="block border p3 rounded cursur-pointer mb-2"
        >
          <input
            type="radio"
            name="address"
            checked={selectedAddress?._id === addr._id}
            onChange={() => setSelectedAddress(addr)}
            className="mr-2"
          />
          <strong>{addr.fullName}</strong>
          <p className="text-sm">{addr.phone}</p>
          <p className="text-sm">
            {addr.addressLine}, {addr.city}, {addr.state} - {addr.pincode}
          </p>
        </label>
      ))}
      <h2 className="font-semibold mb-2">Order Summary</h2>
      <p>Total Amount :${total}</p>
      <button
        onClick={handlePlaceOrder}
        className="w-full mt-4 p-2 bg-green-500 text-white rounded hover:bg-green-600"
      >
        Place Order (COD)
      </button>
      {message && <p className="mt-3 text-sm text-gray-700">{message}</p>}
    </div>
  );
}
