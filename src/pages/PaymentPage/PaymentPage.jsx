import { use, useEffect, useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import { AuthContext } from "../../Contexts/AuthContext/AuthProvider";
import useUserRole from "../../hooks/useUserRole";

const PaymentPage = () => {
  const { axiosSecure } = useAxiosSecure();
  const stripe = useStripe();
  const elements = useElements();
  const { user } = use(AuthContext);
  const navigate = useNavigate();
  const plan = JSON.parse(localStorage.getItem("subscriptionPlan"));
  const [clientSecret, setClientSecret] = useState("");
  const { refetch } = useUserRole();

  useEffect(() => {
    if (plan?.price) {
      axiosSecure.post("/create-payment-intent", { price: plan.price })
        .then(res => {
          setClientSecret(res.data.clientSecret);
        });
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);
    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (error) return toast.error(error.message);

    const { paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      payment_method: paymentMethod.id,
    });

    if (paymentIntent.status === "succeeded") {
      const premiumTaken = new Date(Date.now() + plan.value * 60 * 1000).toISOString();
      await axiosSecure.patch(`/users/premium/${user.email}`, { premiumTaken });
      toast.success("Subscription successful!");
      navigate("/premium-articles");
      refetch();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-100 via-purple-100 to-pink-100 py-10">
      {/* Banner */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white py-12 text-center shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Subscribe to {plan?.label}</h1>
        <p className="text-lg font-medium">Get access to premium articles and exclusive content</p>
      </div>

      {/* Payment Card */}
      <div className="max-w-xl mx-auto my-12 p-8 bg-white rounded-2xl shadow-2xl border border-purple-200">
        <h2 className="text-2xl font-bold mb-6 text-center text-purple-600">
          Pay ${plan?.price} for {plan?.label}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="p-4 border-2 border-dashed border-purple-300 rounded-md bg-gray-50">
            <CardElement className="text-base p-2" />
          </div>

          <button
            className="btn w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600"
            type="submit"
            disabled={!stripe}
          >
            Pay Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentPage;
