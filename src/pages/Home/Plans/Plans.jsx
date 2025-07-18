import React from 'react';
import { useNavigate } from 'react-router';

const Plans = () => {

    const navigate= useNavigate()

  const plans = [
  {
    name: "Free Trial",
    price: 10,
    duration: "1 Minute",
    value: 1,
    note: "Free access for 1 minute to explore premium content.",
    features: [
      "Access to 1 premium article",
      "No commitment",
      "Preview of exclusive reporting and in-depth stories"
    ],
    buttonText: "Try Free for 1 Minute",
    color: "border-green-400 bg-green-100 text-green-700",
    btn: "bg-green-400 text-white hover:bg-green-500"
  },
  {
    name: "Individual Premium",
    price: 300,
    duration: "5 Days",
    value: 5 * 24 * 60,
    note: "$10 for 5 days of unlimited premium access.",
    features: [
      "Unlimited access to all premium articles",
      "No ads",
      "Daily news brief via email"
    ],
    buttonText: "Get 5 Days Access",
    color: "border-indigo-400 bg-indigo-100 text-indigo-700",
    btn: "bg-indigo-400 text-white hover:bg-indigo-500"
  },
  {
    name: "Family Plan",
    price: 500,
    duration: "10 Days",
    value: 10 * 24 * 60,
    note: "For up to 6 family members in the same household.",
    features: [
      "Access for up to 6 accounts",
      "Parental controls for kids’ accounts",
      "Full access to premium articles, editorials, and archives",
      "Daily news highlights for each member"
    ],
    buttonText: "Get 10 Days for Family",
    color: "border-orange-400 bg-orange-100 text-orange-700",
    btn: "bg-orange-400 text-white hover:bg-orange-500"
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
    <section className="py-5 text-white my-10 border border-slate-300 rounded-lg">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-black text-center mb-12">Choose Your Premium Plan</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div key={i} className={`rounded-lg border-2 ${plan.color} p-6 shadow-xl flex flex-col`}>
              {plan.name === "Premium Individual" && (
                <div className="text-xs font-semibold uppercase text-pink-700 mb-2">Free For 1 Month</div>
              )}
              <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
              <p className="text-2xl font-bold">${plan.price} <span className="text-sm font-medium">{plan.duration}</span></p>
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