import React from 'react';
import { useNavigate } from 'react-router';

const Plans = () => {

    const navigate= useNavigate()
  const plans = [
    {
      name: "Premium Individual",
      price: 10,
      duration: "1 Minutes",
      value: 1,
      note: "Free for 1 minutes, then $50.99 per month after.",
      features: [
        "1 Premium account",
        "Cancel anytime",
        "15 hours/month of listening time from our audiobooks subscriber catalog"
      ],
      buttonText: "Try free for 1 Minutes",
      color: "border-pink-400 bg-pink-100 text-pink-700",
      btn: "bg-pink-400 text-white hover:bg-pink-500"
    },
    {
      name: "Premium Duo",
      price: 300,
      duration: "5 Days",
      value: 5*24*60,
      note: "For couples who reside at the same address.",
      features: [
        "2 Premium accounts",
        "Cancel anytime",
        "15 hours/month of listening time from our audiobooks subscriber catalog (plan manager only)"
      ],
      buttonText: "Get Premium Duo",
      color: "border-yellow-400 bg-yellow-100 text-yellow-700",
      btn: "bg-yellow-400 text-black hover:bg-yellow-500"
    },
    {
      name: "Premium Family",
      price: 500,
      duration: "10 Days",
      value: 10*24*60,
      note: "For up to 6 Family members residing at the same address.",
      features: [
        "Up to 6 Premium or Kids accounts",
        "Block explicit music",
        "Access to Spotify Kids",
        "Cancel anytime",
        "15 hours/month of listening time from our audiobooks subscriber catalog (plan manager only)"
      ],
      buttonText: "Get Premium Family",
      color: "border-blue-400 bg-blue-100 text-blue-700",
      btn: "bg-blue-400 text-white hover:bg-blue-500"
    }
  ];

  const handlePlan = (value, price, duration)=>{
        const planData= {
            label: duration,            
            value: value,
            price: price
        }
        localStorage.setItem("subscriptionPlan", JSON.stringify(planData));
        navigate("/payment")
  }

  return (
    <section className="bg-black py-12 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Choose Your Premium Plan</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div key={i} className={`rounded-lg border-2 ${plan.color} p-6 shadow-xl flex flex-col`}>
              {plan.name === "Premium Individual" && (
                <div className="text-xs font-semibold uppercase text-pink-700 mb-2">Free For 1 Month</div>
              )}
              <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
              <p className="text-2xl font-bold">{plan.price} <span className="text-sm font-medium">{plan.duration}</span></p>
              <ul className="mt-4 space-y-2 text-sm">
                {plan.features.map((f, idx) => (
                  <li key={idx}>• {f}</li>
                ))}
              </ul>
              <button onClick={()=>handlePlan(plan.value, plan.price, plan.duration)} className={`mt-auto w-full py-2 rounded ${plan.btn} font-semibold`}>
                {plan.buttonText}
              </button>
              <p className="text-xs mt-2 opacity-70">{plan.note} <a href="#" className="underline">Terms apply</a>.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Plans;