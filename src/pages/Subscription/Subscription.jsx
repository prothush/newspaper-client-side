import { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

const Subscription = () => {
  const navigate = useNavigate();

  const options = [
    { label: "1 Minute (for testing)", value: 1, price: 10 },
    { label: "5 Days", value: 5 * 24 * 60, price: 300 },   // 5 days in minutes
    { label: "10 Days", value: 10 * 24 * 60, price: 500 }, // 10 days in minutes
  ];

  const [selected, setSelected] = useState(options[0]);


  const handleSubscribe = () => {
    if (!selected) return toast.error("Please select a subscription duration");
    
    // You can send this info via context or localStorage
    localStorage.setItem("subscriptionPlan", JSON.stringify(selected));

    navigate("/payment");
  };

  return (
    <div className="p-6 max-w-4xl mx-auto min-h-screen my-10">
      {/* Banner */}
      <div className="bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 rounded-lg p-6 text-center shadow-lg mb-8">
        <h2 className="text-3xl font-bold mb-2">Subscribe to Premium</h2>
        <p className="text-gray-700">Unlock exclusive premium articles and features by becoming a subscriber!</p>
      </div>

      {/* Subscription Form */}
      <div className="bg-base-200 rounded-lg p-6 space-y-4 shadow-md">
        <label className="block font-semibold text-lg">Choose Subscription Duration:</label>
        <select
          className="select select-bordered w-full"
          value={selected.value}
          onChange={(e) => {
            const option = options.find(opt => opt.value == e.target.value);
            setSelected(option);
          }}
        >
          {options.map((opt, index) => (
            <option key={index} value={opt.value}>
              {opt.label} - ${opt.price}
            </option>
          ))}
        </select>

        <p className="text-gray-600">Price: <strong>${selected.price}</strong></p>

        <button onClick={handleSubscribe} className="btn btn-primary w-full">
          Proceed to Payment
        </button>
      </div>
    </div>
  );
};

export default Subscription;
